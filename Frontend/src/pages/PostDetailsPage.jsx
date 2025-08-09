import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import { toast } from "react-toastify";
import { authState } from "../store/authStore";

const PostDetailsPage = () => {
  const { id } = useParams();
  const { user } = authState.use();
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const load = async () => {
    const posts = await api.get("/posts");
    const foundPost = posts.find((post) => post.id === id);
    setPost(foundPost || null);
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      await api.post(`/posts/${id}/comment`, { text: comment });
      setComment("");
      load();
    } catch {
      toast.error("Couldn't comment");
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!post)
    return <div className="text-center text-[var(--muted)]">Loading...</div>;

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="text-sm text-[var(--muted)]">
          {new Date(post.createdAt).toLocaleString()}
        </div>
        <div className="mt-2 whitespace-pre-wrap">{post.text}</div>
      </div>

      <div className="card p-4">
        <h2 className="font-semibold">Comments</h2>
        {user && (
          <form onSubmit={addComment} className="mt-3 flex gap-2">
            <input
              className="input"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment"
            />
            <button className="btn btn-primary">Send</button>
          </form>
        )}
        <div className="mt-3 space-y-2">
          {(post.comments || []).map((comment) => (
            <div key={comment.id} className="border rounded-md px-3 py-2">
              <div className="text-xs text-[var(--muted)]">
                {new Date(comment.createdAt).toLocaleString()}
              </div>
              <div className="text-sm">{comment.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostDetailsPage;
