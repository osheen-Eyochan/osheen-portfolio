import React from "react";

const Skills = () => {
  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Python", level: 80 },
    { name: "CSS/Tailwind", level: 75 },
  ];

  return (
    <section className="py-16 bg-[#F7F5F2]" id="skills"> {/* soft beige background */}
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-[#1C2A57] text-center mb-10">Skills</h2> {/* deep blue heading */}
        <div className="space-y-6">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="font-medium text-[#1C2A57]">{skill.name}</span> {/* deep blue */}
                <span className="text-[#D4BA6A] font-semibold">{skill.level}%</span> {/* warm gold */}
              </div>
              <div className="w-full bg-[#EDE7DB] rounded-full h-4"> {/* pale beige track */}
                <div
                  className="h-4 rounded-full"
                  style={{
                    width: `${skill.level}%`,
                    backgroundColor: "#1C2A57", // deep blue bar
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
