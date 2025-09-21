import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-3 mt-auto">
      <div className="container text-center">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} CipherGuard. All rights reserved.
        </p>
        <small>
          <a href="#" className="text-white text-decoration-none mx-2">
            Privacy Policy
          </a>
          |
          <a href="#" className="text-white text-decoration-none mx-2">
            Terms of Service
          </a>
        </small>
      </div>
    </footer>
  );
};

export default Footer;
