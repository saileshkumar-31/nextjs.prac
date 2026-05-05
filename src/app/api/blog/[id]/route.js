// /api/blog/[id]

import { prisma } from "../../../../../lib/prisma";

export async function GET(request, { params }) {
  // 1. Data from frontend
  const { id } = await params;

  // 2. DB Logic
  const db_data = await prisma.blog.findUnique({
    where: { blog_id: id },
  });

  // 3. Data to frontend
  return Response.json({ message: "Blog fetched successfully", data: db_data });
}

export async function PUT(request, { params }) {
  // 1. Data from frontend
  const { id } = await params;
  const { blog_title, blog_short_description, blog_content, blog_created_by, blog_created_profile_url } = await request.json();

  // 2. DB Logic
  const db_data = await prisma.blog.update({
    where: { blog_id: id },
    data: {
      blog_title: blog_title,
      blog_short_description: blog_short_description,
      blog_content: blog_content,
      blog_created_by: blog_created_by,
      blog_created_profile_url: blog_created_profile_url,
    },
  });

  // 3. Data to frontend
  return Response.json({ message: "Blog updated successfully", data: db_data });
}

export async function DELETE(request, { params }) {
  // 1. Data from frontend
  const { id } = await params;

  // 2. DB Logic 
  await prisma.blog.delete({
    where: { blog_id: id },
  });

  // 3. Data to Frontend
  return Response.json({ message: "Blog deleted successfully" });
}