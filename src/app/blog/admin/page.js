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

const INITIAL_FORM = {
  blog_title: "",
  blog_short_description: "",
  blog_content: "",
  blog_created_by: "",
  blog_created_profile_url: "",
};

const Page = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const fetchBlogs = () => {
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => setBlogs(Array.isArray(data) ? data : []))
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setEditingId(null);
  };

  const handleEdit = (blog) => {
    setForm({
      blog_title: blog.blog_title,
      blog_short_description: blog.blog_short_description,
      blog_content: blog.blog_content,
      blog_created_by: blog.blog_created_by,
      blog_created_profile_url: blog.blog_created_profile_url,
    });
    setEditingId(blog.blog_id);
    setDeleteConfirmId(null);
  };

  const handleCreate = () => {
    resetForm();
    setDeleteConfirmId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (editingId) {
        const res = await fetch(`/api/blog/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to update");
      } else {
        const res = await fetch("/api/blog", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to create");
      }
      resetForm();
      fetchBlogs();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete");
      setDeleteConfirmId(null);
      if (editingId === id) resetForm();
      fetchBlogs();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Blog Admin</h1>
        <Link href="/blog" className="text-indigo-600 hover:underline">
          ← View Blog
        </Link>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg">
          {error}
        </div>
      )}

      {/* Create / Edit Form */}
      <section className="mb-10 p-6 bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Edit Blog" : "Create New Blog"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              required
              value={form.blog_title}
              onChange={(e) => setForm({ ...form, blog_title: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Short Description</label>
            <input
              type="text"
              value={form.blog_short_description}
              onChange={(e) =>
                setForm({ ...form, blog_short_description: e.target.value })
              }
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Content</label>
            <textarea
              rows={6}
              required
              value={form.blog_content}
              onChange={(e) => setForm({ ...form, blog_content: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 resize-y"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Author Name</label>
            <input
              type="text"
              required
              value={form.blog_created_by}
              onChange={(e) => setForm({ ...form, blog_created_by: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Author Profile Image URL</label>
            <input
              type="url"
              value={form.blog_created_profile_url}
              onChange={(e) =>
                setForm({ ...form, blog_created_profile_url: e.target.value })
              }
              placeholder="https://..."
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-600 bg-white dark:bg-zinc-800"
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
              {submitting ? "Saving..." : editingId ? "Update" : "Create"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={handleCreate}
                className="px-6 py-2 border border-gray-300 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Blog List */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Existing Blogs</h2>
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : blogs.length === 0 ? (
          <p className="text-gray-500 py-8">No blogs yet. Create one above.</p>
        ) : (
          <ul className="space-y-4">
            {blogs.map((blog) => (
              <li
                key={blog.blog_id}
                className="p-4 bg-white dark:bg-zinc-900 rounded-lg border border-gray-200 dark:border-zinc-800 flex items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold truncate">{blog.blog_title}</h3>
                  <p className="text-sm text-gray-500">{blog.blog_created_by} · {formatDate(blog.created_at)}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="px-4 py-2 text-sm bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-900/60"
                  >
                    Edit
                  </button>
                  {deleteConfirmId === blog.blog_id ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDelete(blog.blog_id)}
                        disabled={submitting}
                        className="px-4 py-2 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="px-4 py-2 text-sm border border-gray-300 dark:border-zinc-600 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirmId(blog.blog_id)}
                      className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default Page;
