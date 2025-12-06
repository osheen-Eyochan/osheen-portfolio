import React from "react";

const Education = () => {
  return (
    <section id="education" className="py-16 bg-[#EFEDE9]">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1C2A57] mb-8">
          Education
        </h2>

        <div className="space-y-8">

          {/* MCA */}
          <div className="border-l-4 border-[#D4BA6A] pl-4">
            <h3 className="text-xl font-semibold text-[#1C2A57]">
              Master of Computer Applications (MCA)
            </h3>
            <p className="text-[#1C2A57]/80">
              Rajiv Gandhi Institute of Technology, Kottayam <br />
              Kerala Technological University
            </p>
            <p className="text-[#1C2A57]/60">2024 – 2026</p>
            <p className="text-[#1C2A57]/80 mt-1">CGPA: 7.84</p>
          </div>

          {/* BSc Mathematics */}
          <div className="border-l-4 border-[#D4BA6A] pl-4">
            <h3 className="text-xl font-semibold text-[#1C2A57]">
              Bachelor's Degree in Mathematics
            </h3>
            <p className="text-[#1C2A57]/80">
              Sanatan Dharma College, Alappuzha <br />
              University of Kerala
            </p>
            <p className="text-[#1C2A57]/60">2021 – 2024</p>
            <p className="text-[#1C2A57]/80 mt-1">CGPA: 7.6</p>
          </div>

          {/* Higher Secondary */}
          <div className="border-l-4 border-[#D4BA6A] pl-4">
            <h3 className="text-xl font-semibold text-[#1C2A57]">
              Higher Secondary Education
            </h3>
            <p className="text-[#1C2A57]/80">
              Holy Family Higher Secondary School, Kottar
            </p>
            <p className="text-[#1C2A57]/60">2019 – 2021</p>
            <p className="text-[#1C2A57]/80 mt-1">Percentage: 96.3%</p>
          </div>

          {/* SSLC */}
          <div className="border-l-4 border-[#D4BA6A] pl-4">
            <h3 className="text-xl font-semibold text-[#1C2A57]">
              Secondary Education
            </h3>
            <p className="text-[#1C2A57]/80">
              St Joseph's Public School, Pollethai (CBSE)
            </p>
            <p className="text-[#1C2A57]/60">2018 – 2019</p>
            <p className="text-[#1C2A57]/80 mt-1">Percentage: 87.5%</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;
