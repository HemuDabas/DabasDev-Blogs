"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Edit2, Trash2, Image as ImageIcon, Plus } from "lucide-react";

interface Blog {
  _id: string;
  title: string;
  description: string;
  image: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();

      if (res.ok) setBlogs(data.blogs);
      else setError(data.message || "Failed to fetch blogs");
    } catch {
      setError("Error loading blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog?")) return;

    try {
      const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });

      if (res.ok) {
        setBlogs((prev) => prev.filter((b) => b._id !== id));
      } else {
        alert("Delete failed");
      }
    } catch {
      alert("Error deleting blog");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin h-10 w-10 border-b-2 border-blue-500 rounded-full"></div>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-400 text-center">{error}</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Dashboard
          </h1>
          <p className="text-neutral-400 text-sm">
            Manage your blog posts
          </p>
        </div>

        <Link
          href="/admin/add"
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-medium w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          Create Post
        </Link>

      </div>

      {/* Empty State */}
      {blogs.length === 0 ? (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-10 text-center">

          <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-5">
            <ImageIcon className="text-neutral-500 w-8 h-8" />
          </div>

          <h3 className="text-white text-lg font-semibold mb-2">
            No posts yet
          </h3>

          <p className="text-neutral-400 text-sm mb-6">
            Create your first blog post to get started.
          </p>

          <Link
            href="/admin/add"
            className="text-blue-400 hover:text-blue-300 flex items-center justify-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" />
            Create Post
          </Link>

        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">

            <table className="w-full">

              <thead className="border-b border-neutral-800 text-sm text-neutral-400">
                <tr>
                  <th className="p-4 text-left">Title</th>
                  <th className="p-4 text-left">Author</th>
                  <th className="p-4 text-left">Date</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody>

                {blogs.map((blog) => (
                  <tr
                    key={blog._id}
                    className="border-b border-neutral-800 hover:bg-neutral-800/40"
                  >

                    <td className="p-4">

                      <div className="flex items-center gap-3">

                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-10 h-10 rounded object-cover"
                        />

                        <div>
                          <p className="text-white font-medium line-clamp-1">
                            {blog.title}
                          </p>

                          <p className="text-neutral-500 text-xs line-clamp-1">
                            {blog.description}
                          </p>
                        </div>

                      </div>

                    </td>

                    <td className="p-4 text-neutral-300 text-sm">
                      Admin
                    </td>

                    <td className="p-4 text-neutral-400 text-sm">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </td>

                    <td className="p-4">

                      <div className="flex justify-end gap-2">

                        <Link
                          href={`/admin/edit/${blog._id}`}
                          className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleDelete(blog._id)}
                          className="p-2 bg-red-500/10 text-red-400 rounded-lg"
                          aria-label="Delete blog post"
                          title="Delete blog post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                      </div>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          {/* Mobile Cards */}
          <div className="grid gap-4 md:hidden">

            {blogs.map((blog) => (

              <div
                key={blog._id}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-4"
              >

                <div className="flex gap-3">

                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-14 h-14 rounded-lg object-cover"
                  />

                  <div className="flex-1 min-w-0">

                    <h3 className="text-white font-semibold text-sm line-clamp-1">
                      {blog.title}
                    </h3>

                    <p className="text-neutral-400 text-xs mt-1">
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </p>

                  </div>

                </div>

                <div className="flex justify-between items-center mt-4 pt-3 border-t border-neutral-800">

                  <span className="text-xs text-neutral-400">
                    Admin
                  </span>

                  <div className="flex gap-2">

                    <Link
                      href={`/admin/edit/${blog._id}`}
                      className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"
                    >
                      <Edit2 className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => handleDelete(blog._id)}
                      className="p-2 bg-red-500/10 text-red-400 rounded-lg"
                      aria-label="Delete blog post"
                      title="Delete blog post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>
        </>
      )}
    </div>
  );
}