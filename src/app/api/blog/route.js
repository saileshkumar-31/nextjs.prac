import { prisma } from "../../../../lib/prisma";

export async function GET() {
  // 1. Data from frontend

  // 2. DB Logic
  const db_data = await prisma.blog.findMany();

  // 3. Data to frontend
  return Response.json(db_data);
}

export async function POST(request) {
  // 1. Data from frontend
  const { blog_title, blog_short_description, blog_content, blog_created_by, blog_created_profile_url } = await request.json();

  // 2. DB Logic
  const db_data = await prisma.blog.create({
    data: {
      blog_title: blog_title,
      blog_short_description: blog_short_description,
      blog_content: blog_content,
      blog_created_by: blog_created_by,
      blog_created_profile_url: blog_created_profile_url,
      is_public: false,
    },
  });

  return Response.json({ message: "Blog created successfully", data: db_data });
}
