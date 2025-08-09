const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: { type: String, required: true },
    imageUrl: { type: String, default: "" },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    comments: [commentSchema],
  },
  { timestamps: true }
);

const Post = mongoose.model("Post", postSchema);

// crete
exports.create = function createPost({ userId, text, imageUrl = "" }) {
  return Post.create({ userId, text, imageUrl });
};

exports.list = function listPosts() {
  return Post.find({}).sort({ createdAt: -1 }).exec();
};

// remove
exports.remove = async function removePost(id, userId) {
  const post = await Post.findById(id).exec();
  if (!post) return false;
  if (String(post.userId) !== String(userId)) return false;
  await post.deleteOne();
  return true;
};

// like
exports.toggleLike = async function toggleLike(id, userId) {
  const post = await Post.findById(id).exec();
  if (!post) return null;
  const uid = new mongoose.Types.ObjectId(userId);
  const index = post.likes.findIndex((l) => String(l) === String(uid));
  if (index >= 0) post.likes.splice(index, 1);
  else post.likes.push(uid);
  await post.save();
  return post;
};

// add comm
exports.addComment = async function addComment(id, userId, text) {
  const post = await Post.findById(id).exec();
  if (!post) return null;
  post.comments.push({ userId, text });
  await post.save();
  const c = post.comments[post.comments.length - 1];
  return {
    id: String(c._id),
    userId: String(c.userId),
    text: c.text,
    createdAt: c.createdAt,
  };
};

// remove comm
exports.deleteComment = async function deleteComment(
  postId,
  commentId,
  userId
) {
  const post = await Post.findById(postId).exec();
  if (!post) return false;
  const idx = post.comments.findIndex(
    (c) => String(c._id) === String(commentId)
  );
  if (idx === -1) return false;
  const comment = post.comments[idx];
  if (
    String(comment.userId) !== String(userId) &&
    String(post.userId) !== String(userId)
  )
    return false;
  post.comments.splice(idx, 1);
  await post.save();
  return true;
};
