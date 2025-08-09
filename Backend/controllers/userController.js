const userModel = require("../models/userModel");
const postModel = require("../models/postModel");

exports.getByUsername = async (req, res) => {
  const user = await userModel.findByUsername(req.params.username);
  if (!user) return res.status(404).json({ message: "User not found" });
  const allPosts = await postModel.list();
  const posts = allPosts
    .filter((post) => String(post.userId) === String(user._id))
    .map((post) => ({
      id: String(post._id),
      userId: String(post.userId),
      text: post.text,
      createdAt: post.createdAt,
      likeCount: post.likes.length,
      commentCount: post.comments.length,
    }));
  res.json({ profile: userModel.publicProfile(user), posts });
};

exports.updateMe = async (req, res) => {
  const { name, bio, avatarUrl } = req.body || {};
  const updated = await userModel.update(req.user.id, {
    ...(name !== undefined ? { name } : {}),
    ...(bio !== undefined ? { bio } : {}),
    ...(avatarUrl !== undefined ? { avatarUrl } : {}),
  });
  res.json({ profile: userModel.publicProfile(updated) });
};
