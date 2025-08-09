import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authState } from "../store/authStore";
import { toast } from "react-toastify";

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = authState.use();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup({ name, email, username, password });
      toast.success("Welcome to Tweety");
      navigate("/feed");
    } catch {
      toast.error("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto">
      <div className="card p-6">
        <h1 className="text-lg font-semibold">Create account</h1>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <input
            className="input"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="input"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-primary w-full" disabled={loading}>
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>
        <div className="mt-3 text-sm">
          Already have an account?{" "}
          <Link className="link" to="/login">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
