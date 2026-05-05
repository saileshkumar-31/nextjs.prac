"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const Page = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(Array.isArray(data) ? data : []);
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
        setBlogs([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading blog posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <p className="text-lg text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
        {blogs.map((blog) => (
          <Link
            key={blog.blog_id}
            href={`/blog/${blog.blog_id}`}
            className="group block bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 dark:border-zinc-800"
          >
            <div className="aspect-[16/10] bg-gradient-to-br from-indigo-500 to-purple-700 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/80 text-4xl font-bold">
                  {blog.blog_title?.charAt(0) || "B"}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 shrink-0">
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
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {blog.blog_created_by}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {blog.blog_title}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {blog.blog_short_description}
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span>{formatDate(blog.created_at)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {blogs.length === 0 && (
        <p className="text-center text-gray-500 py-12">No blog posts yet.</p>
      )}
    </div>
  );
};

export default Page;
