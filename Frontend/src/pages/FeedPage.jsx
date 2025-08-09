import React, { useEffect, useState } from "react";
import PostComposer from "../components/PostComposer";
import PostCard from "../components/PostCard";
import { api } from "../services/api";

const FeedPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const response = await api.get("/posts");
      setPosts(response);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-4">
      <PostComposer onPosted={load} />
      {loading ? (
        <div className="text-center text-[var(--muted)]">Loading feed...</div>
      ) : posts.length === 0 ? (
        <div className="text-center text-[var(--muted)]">
          No posts yet. Be the first!
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onChanged={load} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedPage;
