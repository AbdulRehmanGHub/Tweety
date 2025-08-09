const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

function hashPassword(password) {
  const salt = "simple_salt";
  return crypto
    .createHash("sha256")
    .update(password + salt)
    .digest("hex");
}

function createToken(user) {
  const secret = process.env.JWT_SECRET || "dev_tweety_secret";
  return jwt.sign({ id: String(user._id || user.id) }, secret, { expiresIn: "7d" });
}

exports.signup = async (req, res) => {
  const { name, email, username, password } = req.body || {};
  if (!name || !email || !username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }
  if (await userModel.findByEmail(email)) {
    return res.status(409).json({ message: "Email already in use" });
  }
  if (await userModel.findByUsername(username)) {
    return res.status(409).json({ message: "Username already taken" });
  }
  const user = await userModel.create({
    name,
    email,
    username,
    passwordHash: hashPassword(password),
    avatarUrl: "",
    bio: "",
  });
  const token = await createToken(user);
  res.status(201).json({ token, user: userModel.publicProfile(user) });
};

exports.login = async (req, res) => {
  const { username, password } = req.body || {};
  const user = await userModel.findByUsername(username);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const ok = user.passwordHash === hashPassword(password || "");
  if (!ok) return res.status(401).json({ message: "Invalid credentials" });
  const token = await createToken(user);
  res.json({ token, user: userModel.publicProfile(user) });
};

exports.authGuard = async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Unauthorized" });
  try {
    const secret = process.env.JWT_SECRET || "dev_tweety_secret";
    const decoded = jwt.verify(token, secret);
    const user = await userModel.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "Unauthorized" });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

exports.me = (req, res) => {
  res.json({ user: userModel.publicProfile(req.user) });
};
