import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/models/Blog";

export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find({ blogId: { $exists: false } }).sort({ createdAt: 1 });
    
    let migratedCount = 0;
    for (let i = 0; i < blogs.length; i++) {
      const blog = blogs[i];
      // Get highest ID so far to avoid collisions
      const lastBlog = await Blog.findOne({ blogId: { $ne: null } }).sort({ blogId: -1 });
      const nextId = (lastBlog && typeof lastBlog.blogId === 'number') ? lastBlog.blogId + 1 : 1;
      
      blog.blogId = nextId;
      await blog.save();
      migratedCount++;
    }
    
    return NextResponse.json({ 
      success: true, 
      message: `Migrated ${migratedCount} blogs.`,
      count: migratedCount 
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
