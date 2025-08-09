import React from "react";

const Footer = () => {
  return (
    <footer className="py-8 text-center text-xs text-[var(--muted)]">
      © {new Date().getFullYear()} Tweety | by{" "}
      <a
        className="text-[var(--muted)]"
        target="_blank"
        href="https://www.techabdul.com/"
      >
        Abdul Rehman
      </a>
    </footer>
  );
};

export default Footer;
