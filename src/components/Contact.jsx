import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-16 bg-[#F7F5F2]" id="contact"> {/* soft beige background */}
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#1C2A57] text-center mb-10">Contact Me</h2> {/* deep blue heading */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input 
            type="text" 
            name="name" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={handleChange}
            className="w-full p-3 border border-[#D4BA6A]/50 rounded focus:outline-none focus:ring-2 focus:ring-[#1C2A57]"
            required
          />
          <input 
            type="email" 
            name="email" 
            placeholder="Your Email" 
            value={formData.email} 
            onChange={handleChange}
            className="w-full p-3 border border-[#D4BA6A]/50 rounded focus:outline-none focus:ring-2 focus:ring-[#1C2A57]"
            required
          />
          <textarea 
            name="message" 
            placeholder="Your Message" 
            value={formData.message} 
            onChange={handleChange}
            className="w-full p-3 border border-[#D4BA6A]/50 rounded focus:outline-none focus:ring-2 focus:ring-[#1C2A57]"
            rows="5"
            required
          ></textarea>
          <div className="flex justify-center">
            <button 
              type="submit" 
              className="bg-[#CBB67B] text-white px-6 py-3 rounded transition-colors duration-300 hover:bg-[#1C2A57] hover:text-[#F7F5F2]"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
