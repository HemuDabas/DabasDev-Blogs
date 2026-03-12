import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import connectDB from "@/lib/db";
import Blog, { IBlog } from "@/models/Blog";
import Navbar from "./components/Navbar";

// Next.js config to revalidate this page or make it dynamic
export const revalidate = 0; // Fetch fresh data always for simplicity in this project scope

async function getBlogs(search?: string, category?: string) {
  await connectDB();
  
  let query: any = {};
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }
  
  if (category && category !== "All") {
    query.category = category;
  }

  const blogs = await Blog.find(query).sort({ createdAt: -1 });
  // Need to serialize to plain objects because of Server Components passing Data down,
  // Or just map them nicely:
  return blogs.map((b: IBlog) => ({
    _id: b._id.toString(),
    blogId: b.blogId,
    title: b.title,
    description: b.description,
    image: b.image,
    imageAlt: b.imageAlt,
    tags: b.tags,
    category: b.category,
    createdAt: b.createdAt.toISOString(),
  }));
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const { search, category } = await searchParams;
  const currentCategory = category || "All";
  const blogs = await getBlogs(search, currentCategory);
  
  const categories = ["All", "Projects", "Game Updates", "Others"];

  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-[var(--brand-primary)]/30">
     <Navbar/>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--brand-primary)]/10 rounded-full blur-[100px] pointer-events-none" />
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Insights & <br />
            <span className="bg-linear-to-r from-[var(--brand-primary)] to-[var(--brand-secondary)] bg-clip-text text-transparent">
              Discoveries
            </span>
          </h1>
          <p className="text-lg text-neutral-400 md:text-xl">
            Thoughts, stories, and technical explorations. Read the latest content published below.
          </p>
        </div>

        {/* Categories Section */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={cat === "All" ? "/" : `/?category=${cat}`}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                currentCategory === cat
                  ? "bg-[var(--brand-primary)] text-white shadow-lg shadow-[var(--brand-primary)]/20"
                  : "bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800"
              }`}
            >
              {cat}
            </Link>
          ))}
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-neutral-500" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No Posts Found</h2>
            <p className="text-neutral-400 max-w-sm mx-auto">
              We couldn't find any articles matching your search. Try different keywords!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog: any) => (
              <Link
                href={`/blog/${blog.blogId || blog._id}`}
                key={blog._id}
                className="group relative bg-neutral-900/50 border border-neutral-800/80 rounded-3xl overflow-hidden hover:bg-neutral-900 hover:border-neutral-700 transition-all duration-300 flex flex-col"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.imageAlt || blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] text-xs font-semibold tracking-wide">
                      {blog.category}
                    </span>
                    <span className="text-xs text-neutral-500 font-medium tracking-wide">
                      {new Date(blog.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-3 text-neutral-100 group-hover:text-[var(--brand-primary)] transition-colors line-clamp-2">
                    {blog.title}
                  </h2>
                  
                  <p className="text-neutral-400 leading-relaxed mb-4 flex-1 line-clamp-2">
                    {blog.description}
                  </p>

                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {blog.tags.map((tag: string, idx: number) => (
                        <span key={idx} className="text-xs text-neutral-500">#{tag}</span>
                      ))}
                    </div>
                  )}
                  
                  <div className="inline-flex items-center font-medium text-[var(--brand-primary)] group-hover:opacity-80 transition-all mt-auto">
                    Read more
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      
      <footer className="border-t border-neutral-800/80 bg-neutral-950 py-12 text-center text-neutral-500">
        <p>&copy; {new Date().getFullYear()} Hemu Blog. All rights reserved.</p>
      </footer>
    </div>
  );
}
