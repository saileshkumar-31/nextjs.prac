"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const Page = () => {
  const params = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!params?.id) return;
    fetch(`/api/blog/${params.id}`)
      .then((res) => res.json())
      .then((res) => {
        setBlog(res.data);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setBlog(null);
      })
      .finally(() => setLoading(false));
  }, [params?.id]);

  if (loading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading...</p>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen p-8">
        <Link href="/blog" className="text-indigo-600 hover:underline mb-4 inline-block">
          ← Back to Blog
        </Link>
        <p className="text-lg text-red-500">Error: {error || "Blog not found"}</p>
      </div>
    );
  }

  return (
    <article className="min-h-screen p-8 max-w-3xl mx-auto">
      <Link href="/blog" className="text-indigo-600 hover:underline mb-8 inline-block">
        ← Back to Blog
      </Link>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {blog.blog_title}
        </h1>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
            <img
              src={blog.blog_created_profile_url || "#"}
              alt={blog.blog_created_by}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239ca3af'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";
              }}
            />
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{blog.blog_created_by}</p>
            <p className="text-sm text-gray-500">{formatDate(blog.created_at)}</p>
          </div>
        </div>
      </header>
      <div className="prose prose-gray dark:prose-invert max-w-none">
        <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">{blog.blog_content}</p>
      </div>
    </article>
  );
};

export default Page;
