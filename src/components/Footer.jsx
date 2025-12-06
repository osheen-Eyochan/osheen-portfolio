import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1C2A57] text-[#F7F5F2] py-6"> {/* deep blue background & cream text */}
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p>© 2025 Osheen Eyochan. All rights reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a
            href="https://github.com/osheen-Eyochan"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#CBB67B] transition-colors duration-300" // warm gold hover
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/osheen-eyochan-a65a7123b"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#CBB67B] transition-colors duration-300" // warm gold hover
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
