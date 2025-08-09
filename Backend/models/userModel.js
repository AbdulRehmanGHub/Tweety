const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      index: true,
      lowercase: true,
      trim: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    avatarUrl: { type: String, default: "" },
    bio: { type: String, default: "" },
  },
  { timestamps: true }
);

userSchema.methods.publicProfile = function () {
  const { _id, name, username, avatarUrl, bio } = this;
  return { id: String(_id), name, username, avatarUrl, bio };
};

const User = mongoose.model("User", userSchema);

exports.create = async function createUser({
  name,
  email,
  username,
  passwordHash,
  avatarUrl = "",
  bio = "",
}) {
  const user = await User.create({
    name,
    email,
    username,
    passwordHash,
    avatarUrl,
    bio,
  });
  return user;
};

exports.findByUsername = function findByUsername(username) {
  return User.findOne({ username }).exec();
};

exports.findByEmail = function findByEmail(email) {
  return User.findOne({ email: (email || "").toLowerCase() }).exec();
};

exports.findById = function findById(id) {
  return User.findById(id).exec();
};

exports.update = function updateUser(id, updates) {
  return User.findByIdAndUpdate(id, updates, { new: true }).exec();
};

exports.publicProfile = function publicProfile(user) {
  if (typeof user.publicProfile === "function") return user.publicProfile();
  const { _id, name, username, avatarUrl, bio } = user;
  return { id: String(_id), name, username, avatarUrl, bio };
};

// No sessions collection needed when using JWT
