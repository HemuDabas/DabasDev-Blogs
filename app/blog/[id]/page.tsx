import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";
import connectDB from "@/lib/db";
import Blog from "@/models/Blog";


export const revalidate = 0;

async function getBlogById(id: string) {
  try {
    await connectDB();
    
    let query = {};
    if (!isNaN(Number(id))) {
      query = { blogId: Number(id) };
    } else {
      query = { _id: id };
    }
    
    const blog = await Blog.findOne(query);
    if (!blog) return null;
    return {
      _id: blog._id.toString(),
      blogId: blog.blogId,
      title: blog.title,
      description: blog.description,
      image: blog.image,
      imageAlt: blog.imageAlt,
      tags: blog.tags,
      createdAt: blog.createdAt.toISOString(),
    };
  } catch (error) {
    return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = await getBlogById(id);

  if (!blog) {
    notFound();
  }

  return (
    
    <div className="p-5 bg-neutral-950 text-white selection:bg-[var(--brand-primary)]/30">
     
<Link
  href="/"
  className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors mb-8 group"
>
  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
  Back to Blogs
</Link>
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <article>
          <header className="mb-10 text-center">
            <div className="flex items-center justify-center gap-4 text-sm text-neutral-400 font-medium tracking-wide mb-6">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[var(--brand-primary)]" />
                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-700"></span>
              <span className="flex items-center gap-1.5 text-[var(--brand-primary)] bg-[var(--brand-primary)]/10 px-3 py-1 rounded-full">
                <User className="w-4 h-4" />
                Admin
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
              {blog.title}
            </h1>
          </header>

          <div className="w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-12 border border-neutral-800/80 bg-neutral-900 shadow-2xl relative">
            <img
              src={blog.image}
              alt={blog.imageAlt || blog.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none"></div>
          </div>

          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {blog.tags.map((tag: string, idx: number) => (
                <span 
                  key={idx} 
                  className="px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-medium text-neutral-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-a:text-[var(--brand-primary)] hover:prose-a:text-[var(--brand-primary)]/80 prose-img:rounded-3xl prose-p:leading-relaxed text-neutral-300">
            {blog.description.split("\n").map((paragraph: string, idx: number) => (
              <p key={idx} className="mb-6 whitespace-pre-wrap">{paragraph}</p>
            ))}
          </div>
        </article>
      </main>

      <footer className="border-t border-neutral-800/80 bg-neutral-950 py-12 mt-20 text-center text-neutral-500">
        <p>&copy; {new Date().getFullYear()} Hemu Blog. All rights reserved.</p>
      </footer>
    </div>
  );
}
