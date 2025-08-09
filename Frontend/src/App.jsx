import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "./components/Layout";
import FeedPage from "./pages/FeedPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import PostDetailsPage from "./pages/PostDetailsPage";
import { useAuthInit } from "./store/authStore";

const App = () => {
  useAuthInit();
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar
        theme="light"
        newestOnTop
        closeOnClick
        pauseOnHover
      />
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="/feed" element={<FeedPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/u/:username" element={<ProfilePage />} />
          <Route path="/post/:id" element={<PostDetailsPage />} />
          <Route
            path="*"
            element={<div className="container py-10">Not Found</div>}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
