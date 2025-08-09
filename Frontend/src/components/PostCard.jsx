import React from "react";
import { Link } from "react-router-dom";
import { authState } from "../store/authStore";
import { api } from "../services/api";
import { toast } from "react-toastify";

const PostCard = ({ post, onChanged }) => {
  const { user } = authState.use();
  const canDelete = user && user.id === post.userId;

  const like = async () => {
    try {
      await api.post(`/posts/${post.id}/like`);
      onChanged?.();
    } catch {
      toast.error("Couldn't like this post");
    }
  };

  const remove = async () => {
    if (!confirm("Delete this post?")) return;
    try {
      await api.delete(`/posts/${post.id}`);
      toast.success("Post deleted");
      onChanged?.();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <article className="card p-4">
      <div className="flex items-start gap-3">
        <div
          className="h-10 w-10 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-sm font-semibold"
          title={post.author?.name}
        >
          {post.author?.name?.slice(0, 1) || "?"}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm">
            <Link
              to={`/u/${post.author?.username}`}
              className="font-medium link"
            >
              {post.author?.name}
            </Link>
            <span className="text-[var(--muted)]">
              @{post.author?.username}
            </span>
            <span className="text-[var(--muted)]">
              · {new Date(post.createdAt).toLocaleString()}
            </span>
          </div>
          <Link to={`/post/${post.id}`} className="block mt-2">
            <p className="whitespace-pre-wrap">{post.text}</p>
          </Link>
          <div className="mt-3 flex items-center gap-3 text-sm">
            <button className="btn btn-primary h-8" onClick={like}>
              Like ({post.likeCount ?? post.likes?.length ?? 0})
            </button>
            <Link to={`/post/${post.id}`} className="link">
              Comments ({post.commentCount ?? post.comments?.length ?? 0})
            </Link>
            {canDelete && (
              <button className="btn h-8" onClick={remove}>
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
