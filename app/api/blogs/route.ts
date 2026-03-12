import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/models/Blog";

export async function GET() {
  await connectDB();
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, blogs }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await connectDB();
  try {
    const { title, description, image, category, imageAlt, tags } = await request.json();
    
    // Incrementing blogId logic:
    const lastBlog = await Blog.findOne().sort({ blogId: -1 });
    const nextId = lastBlog ? lastBlog.blogId + 1 : 1;
    
    const newBlog = await Blog.create({
      blogId: nextId,
      title,
      description,
      image,
      imageAlt: imageAlt || "",
      tags: tags || [],
      category: category || "Others",
    });
    return NextResponse.json({ success: true, blog: newBlog }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 400 });
  }
}
