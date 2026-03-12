"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, Save, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("Others");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  const router = useRouter();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`/api/blogs/${id}`);
        const data = await res.json();

        if (res.ok) {
          setTitle(data.blog.title);
          setDescription(data.blog.description);
          setImage(data.blog.image);
          setImageAlt(data.blog.imageAlt || "");
          setTags(data.blog.tags?.join(", ") || "");
          setCategory(data.blog.category || "Others");
        } else {
          setError(data.message || "Failed to load blog");
        }
      } catch {
        setError("Error fetching blog details");
      } finally {
        setFetching(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !image) {
      setError("All fields required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/blogs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          image,
          category,
          imageAlt,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });

      if (res.ok) router.push("/admin");
      else setError("Update failed");
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-blue-500 w-10 h-10" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 sm:mb-8">

        <Link
          href="/admin"
          className="p-2 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </Link>

        <div>
          <h1 className="text-xl sm:text-3xl font-bold text-white">
            Edit Post
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm">
            Update your blog post
          </p>
        </div>

      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-6 text-sm">
          {error}
        </div>
      )}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 sm:p-8 space-y-6"
      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* LEFT SIDE */}
          <div className="space-y-5">

            <div>
              <label htmlFor="edit-title" className="text-sm text-neutral-300">Title</label>

              <input
                id="edit-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-white focus:ring-2 focus:ring-purple-500/40 outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-category" className="text-sm text-neutral-300">Category</label>

              <select
                id="edit-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-white"
              >
                <option>Projects</option>
                <option>Game Updates</option>
                <option>Others</option>
              </select>
            </div>

            <div>
              <label htmlFor="edit-tags" className="text-sm text-neutral-300">Tags</label>

              <input
                id="edit-tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-white"
              />
            </div>

            <div>
              <label htmlFor="edit-image-alt" className="text-sm text-neutral-300">
                Image Alt Text
              </label>

              <input
                id="edit-image-alt"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-white"
              />
            </div>

            {/* IMAGE */}
            <div>

              <label className="text-sm text-neutral-300 mb-2 block">
                Cover Image
              </label>

              {!image ? (
                <div className="relative h-36 sm:h-44 border-2 border-dashed border-neutral-800 rounded-lg flex items-center justify-center bg-neutral-950">

                  <input
                    id="edit-cover-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    aria-label="Upload cover image"
                  />

                  <UploadCloud className="text-neutral-400 w-6 h-6" />

                </div>
              ) : (
                <div className="relative h-36 sm:h-44 rounded-lg overflow-hidden border border-neutral-800">

                  <img
                    src={image}
                    alt="preview"
                    className="w-full h-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => setImage("")}
                    className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center text-sm text-white"
                  >
                    Change
                  </button>

                </div>
              )}

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col">

            <label htmlFor="edit-description" className="text-sm text-neutral-300 mb-1">
              Description
            </label>

            <textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 min-h-[220px] md:min-h-[300px] px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg text-white resize-none"
            />

          </div>

        </div>

        {/* SUBMIT */}
        <div className="pt-4 border-t border-neutral-800 flex justify-end">

          <button
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 text-sm"
          >
            {loading ? (
              <Loader2 className="animate-spin w-4 h-4" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save Changes
          </button>

        </div>

      </form>

    </div>
  );
}