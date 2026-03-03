"use client";

import { useState } from "react";
import PostCard from "@/components/PostCard";
import { posts as initialPosts } from "@/data/posts";

export default function CommunityPage() {
  const [posts, setPosts] = useState(initialPosts);
  const [newPost, setNewPost] = useState("");

  const handleAddPost = () => {
    if (!newPost.trim()) return;

    const post = {
        id: Date.now(),
        name: "You",
        role: "Community Member",
        content: newPost,
        createdAt: Date.now(),
      };

    setPosts([post, ...posts]);
    setNewPost("");
  };

  return (
    <main className="min-h-screen px-6 py-16 bg-gradient-to-b from-black to-gray-950 text-white">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold mb-6">
          Community Feed
        </h1>

        {/* Create Post */}
<div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
  <textarea
    value={newPost}
    onChange={(e) => setNewPost(e.target.value)}
    placeholder="Share something with the community..."
    className="w-full bg-black border border-gray-700 rounded-xl p-4 text-white resize-none focus:outline-none focus:border-purple-500 transition"
    rows={3}
  />
  <div className="flex justify-end">
    <button
      onClick={handleAddPost}
      className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl font-medium hover:opacity-90 active:scale-95 transition-all duration-150"
    >
      Post
    </button>
  </div>
</div>

        {/* Feed */}
{posts.length === 0 ? (
  <div className="text-center py-16 border border-dashed border-gray-800 rounded-2xl">
    <p className="text-gray-400">
      No posts yet. Be the first to share something 🚀
    </p>
  </div>
) : (
  posts.map((post) => (
    <PostCard
      key={post.id}
      name={post.name}
      role={post.role}
      content={post.content}
      createdAt={post.createdAt}
    />
  ))
)}
      </div>
    </main>
  );
}