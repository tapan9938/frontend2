import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const technicalSkills = [
    { name: 'Web Development', percentage: 85 },
    { name: 'Java Programming', percentage: 80 },
    { name: 'Python', percentage: 75 },
    { name: 'Database Management', percentage: 70 },
  ];

  const softSkills = [
    { name: 'Communication', percentage: 90 },
    { name: 'Problem Solving', percentage: 88 },
    { name: 'Team Collaboration', percentage: 85 },
    { name: 'Leadership', percentage: 75 },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const SkillBar = ({ skill, index }) => (
    <div className="mb-8 p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:translate-x-2 transition-all duration-300">
      <div className="flex justify-between items-center mb-3">
        <span className="text-lg font-semibold text-white">{skill.name}</span>
        <span className="text-lg font-bold text-yellow-400">{skill.percentage}%</span>
      </div>
      <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 rounded-full transition-all duration-2000 ease-out relative overflow-hidden"
          style={{
            width: isVisible ? `${skill.percentage}%` : '0%',
            transitionDelay: `${index * 200}ms`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="section py-20 px-4" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div className="bg-gradient-to-br from-dark-800/95 to-dark-900/95 backdrop-blur-xl p-8 rounded-2xl border-2 border-yellow-600/40 shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-3xl font-bold text-center mb-8 text-white relative">
              Technical Skills
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full"></span>
            </h3>
            {technicalSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} />
            ))}
          </div>

          {/* Soft Skills */}
          <div className="bg-gradient-to-br from-dark-800/95 to-dark-900/95 backdrop-blur-xl p-8 rounded-2xl border-2 border-yellow-600/40 shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-3xl font-bold text-center mb-8 text-white relative">
              Soft Skills
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full"></span>
            </h3>
            {softSkills.map((skill, index) => (
              <SkillBar key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
