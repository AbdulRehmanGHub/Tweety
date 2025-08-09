const postModel = require("../models/postModel");
const userModel = require("../models/userModel");

exports.list = async (req, res) => {
  const posts = await postModel.list();
  const enriched = await Promise.all(
    posts.map(async (post) => {
      const author = await userModel.findById(post.userId);
      return {
        id: String(post._id),
        userId: String(post.userId),
        text: post.text,
        imageUrl: post.imageUrl,
        createdAt: post.createdAt,
        likes: post.likes.map(String),
        comments: post.comments.map((comment) => ({
          id: String(comment._id),
          userId: String(comment.userId),
          text: comment.text,
          createdAt: comment.createdAt,
        })),
        author: author ? userModel.publicProfile(author) : null,
        likeCount: post.likes.length,
        commentCount: post.comments.length,
      };
    })
  );
  res.json(enriched);
};

exports.create = async (req, res) => {
  const { text, imageUrl = "" } = req.body || {};
  if (!text || !text.trim())
    return res.status(400).json({ message: "Text is required" });
  const post = await postModel.create({
    userId: req.user.id,
    text: text.trim(),
    imageUrl,
  });
  res.status(201).json({ id: String(post._id) });
};

exports.remove = async (req, res) => {
  const ok = await postModel.remove(req.params.id, req.user.id);
  if (!ok) return res.status(403).json({ message: "Not allowed or not found" });
  res.json({ success: true });
};

exports.toggleLike = async (req, res) => {
  const post = await postModel.toggleLike(req.params.id, req.user.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({
    likeCount: post.likes.length,
    liked: post.likes.map(String).includes(String(req.user.id)),
  });
};

exports.comment = async (req, res) => {
  const { text } = req.body || {};
  if (!text || !text.trim())
    return res.status(400).json({ message: "Comment is required" });
  const comment = await postModel.addComment(
    req.params.id,
    req.user.id,
    text.trim()
  );
  if (!comment) return res.status(404).json({ message: "Post not found" });
  res.status(201).json(comment);
};

exports.deleteComment = async (req, res) => {
  const ok = await postModel.deleteComment(
    req.params.postId,
    req.params.commentId,
    req.user.id
  );
  if (!ok) return res.status(403).json({ message: "Not allowed or not found" });
  res.json({ success: true });
};
