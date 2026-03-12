"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, FileImage, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AddBlogPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [tags, setTags] = useState("");
  const [category, setCategory] = useState("Others");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result as string);
        setError("");
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !image) {
      setError("All fields are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          image,
          category,
          imageAlt,
          tags: tags
            .split(",")
            .map((t) => t.trim())
            .filter((t) => t !== ""),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push("/admin");
      } else {
        setError(data.message || "Failed to create blog");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-10">

      {/* HEADER */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">

        <Link
          href="/admin"
          className="p-2 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Create New Post
          </h1>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1">
            Publish a new article to your blog.
          </p>
        </div>

      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-xl mb-6 flex items-center gap-3 text-sm">
          <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
          {error}
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="space-y-8 bg-neutral-900 border border-neutral-800 p-5 sm:p-8 rounded-3xl relative overflow-hidden"
      >

        <div className="absolute top-0 right-0 -m-32 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">

          {/* LEFT COLUMN */}
          <div className="space-y-6">

            <div>
              <label className="text-sm text-neutral-300 ml-1">
                Post Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E.g., Getting Started with Next.js"
                className="w-full mt-2 px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
              />
            </div>

            <div>
              <label htmlFor="category" className="text-sm text-neutral-300 ml-1">
                Category
              </label>

              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full mt-2 px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white"
              >
                <option value="All">All</option>
                <option value="Projects">Projects</option>
                <option value="Game Updates">Game Updates</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-neutral-300 ml-1">
                Tags
              </label>

              <input
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="nextjs, webdev, tutorial"
                className="w-full mt-2 px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white"
              />
            </div>

            <div>
              <label className="text-sm text-neutral-300 ml-1">
                Image Alt Text
              </label>

              <input
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe the image"
                className="w-full mt-2 px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-xl text-white"
              />
            </div>

            {/* IMAGE UPLOAD */}
            <div>

              <label className="text-sm text-neutral-300 ml-1">
                Cover Image
              </label>

              {!image ? (
                <div className="relative mt-2 h-40 sm:h-48 border-2 border-dashed border-neutral-800 rounded-xl flex flex-col items-center justify-center bg-neutral-950">

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    title="Cover Image"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />

                  <UploadCloud className="w-8 h-8 text-neutral-400 mb-2" />

                  <p className="text-sm text-neutral-300">
                    Click to upload image
                  </p>

                  <p className="text-xs text-neutral-500">
                    PNG, JPG or WEBP (Max 5MB)
                  </p>

                </div>
              ) : (
                <div className="relative mt-2 h-40 sm:h-48 rounded-xl overflow-hidden border border-neutral-800">

                  <img
                    src={image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => setImage("")}
                    className="absolute bottom-3 right-3 bg-red-500/80 text-white px-3 py-1 rounded-lg text-xs"
                  >
                    Remove
                  </button>

                </div>
              )}

            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col">

            <label className="text-sm text-neutral-300 ml-1">
              Description / Content
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write your blog post content..."
              className="mt-2 flex-1 min-h-[200px] sm:min-h-[300px] px-4 py-4 bg-neutral-950 border border-neutral-800 rounded-xl text-white resize-none focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
            />

          </div>

        </div>

        {/* SUBMIT */}
        <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row justify-end gap-3">

          <button
            type="submit"
            disabled={loading || !title || !description || !image}
            className="bg-[var(--brand-primary)] text-white px-6 sm:px-8 py-3 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <FileImage className="w-5 h-5" />
            )}

            Publish Post
          </button>

        </div>

      </form>
    </div>
  );
}