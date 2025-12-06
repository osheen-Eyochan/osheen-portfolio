// src/components/Navbar.jsx
import React, { useState } from "react";
import { Sheet, SheetTrigger, SheetContent } from "./ui/Sheet";
import { Menu } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Added: Education & Certificates
  const navLinks = [
    "Home",
    "Services",
    "About",
    "Skills",
    "Projects",
    "Education",
    "Certificates",
    "Contact"
  ];

  return (
    <nav className="w-full bg-[#1C2A57] shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">

        {/* Logo */}
        <div className="text-2xl font-bold text-[#F7F5F2]">MyPortfolio</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <li key={link} className="cursor-pointer">
              <a
                href={`#${link.toLowerCase()}`}
                className="text-[#F7F5F2] hover:text-[#CBB67B] transition-colors duration-300"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Trigger */}
        <SheetTrigger onClick={() => setOpen(true)}>
          <Menu size={24} className="text-[#F7F5F2]" />
        </SheetTrigger>

        {/* Mobile Menu Content */}
        <SheetContent
          open={open}
          onClose={() => setOpen(false)}
          className="bg-[#1C2A57] text-[#F7F5F2]"
        >
          <ul className="flex flex-col space-y-4 mt-4">
            {navLinks.map((link) => (
              <li key={link} className="cursor-pointer">
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="hover:text-[#CBB67B] transition-colors duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </SheetContent>

      </div>
    </nav>
  );
};

export default Navbar;
