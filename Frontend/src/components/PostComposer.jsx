import React, { useState } from "react";
import { api } from "../services/api";
import { toast } from "react-toastify";

const PostComposer = ({ onPosted }) => {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    try {
      await api.post("/posts", { text });
      setText("");
      toast.success("Posted");
      onPosted?.();
    } catch {
      toast.error("Couldn't post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="card p-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's happening?"
        className="input min-h-24"
      />
      <div className="mt-3 flex justify-end">
        <button className="btn btn-primary" disabled={loading || !text.trim()}>
          {loading ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
};

export default PostComposer;
