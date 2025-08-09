import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import PostCard from "../components/PostCard";
import { authState } from "../store/authStore";
import { toast } from "react-toastify";

const ProfilePage = () => {
  const { username } = useParams();
  const { user } = authState.use();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", bio: "", avatarUrl: "" });

  const load = async () => {
    const response = await api.get(`/users/${username}`);
    setProfile(response.profile);
    setPosts(response.posts);
    setForm({
      name: response.profile.name || "",
      bio: response.profile.bio || "",
      avatarUrl: response.profile.avatarUrl || "",
    });
  };

  const save = async () => {
    try {
      await api.put(`/users/me`, form);
      toast.success("Profile updated");
      setEditing(false);
      load();
    } catch {
      toast.error("Update failed");
    }
  };

  useEffect(() => {
    load();
  }, [username]);

  if (!profile)
    return (
      <div className="text-center text-[var(--muted)]">Loading profile...</div>
    );

  const isMe = user && user.username === username;

  return (
    <div className="space-y-4">
      <div className="card p-5 flex items-start gap-4">
        <div className="h-16 w-16 rounded-full bg-[var(--primary)]/10 flex items-center justify-center text-lg font-semibold">
          {profile.name?.slice(0, 1)}
        </div>
        <div className="flex-1">
          {editing ? (
            <div className="space-y-2">
              <input
                className="input"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                className="input"
                placeholder="Avatar URL (optional)"
                value={form.avatarUrl}
                onChange={(e) =>
                  setForm({ ...form, avatarUrl: e.target.value })
                }
              />
              <textarea
                className="input min-h-20"
                placeholder="Bio"
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
              />
              <div className="flex gap-2">
                <button className="btn btn-primary" onClick={save}>
                  Save
                </button>
                <button className="btn" onClick={() => setEditing(false)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="text-lg font-semibold">
                {profile.name}{" "}
                <span className="text-[var(--muted)] font-normal">
                  @{profile.username}
                </span>
              </div>
              {profile.bio && (
                <div className="text-sm text-[var(--muted)]">{profile.bio}</div>
              )}
              {isMe && (
                <button
                  className="btn btn-secondary mt-3"
                  onClick={() => setEditing(true)}
                >
                  Edit profile
                </button>
              )}
            </>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold">My recent posts</h2>
      </div>
      <div className="space-y-3">
        {posts.length === 0 ? (
          <div className="text-center text-[var(--muted)]">No posts yet</div>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={{ ...post, author: profile }}
              onChanged={load}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
