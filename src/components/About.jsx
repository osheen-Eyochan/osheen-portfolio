import React from "react";
import profileImg from "../assets/profile.jpg";

const About = () => {
  return (
    <section className="py-20 bg-[#EFEDE9]" id="about"> {/* slightly warmer beige shade */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 px-6">
        {/* Profile Image */}
        <img 
          src={profileImg} 
          alt="Profile" 
          className="w-48 h-48 rounded-full object-cover border-4 border-[#D4BA6A] shadow-xl" // warmer gold border
        />

        {/* Text Content */}
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C2A57]">About Me</h2> {/* deep blue */}
          <p className="text-[#1C2A57]/85 text-base md:text-lg leading-relaxed">
            I’m a passionate developer with experience in web and backend development. 
            I love creating projects that combine clean design with powerful functionality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
