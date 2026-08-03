const skills = [
  { name: "Java", level: "90%" },
  { name: "Python", level: "85%" },
  { name: "React", level: "80%" },
  { name: "Spring Boot", level: "75%" },
  { name: "FastAPI", level: "80%" },
  { name: "JavaScript", level: "85%" },
  { name: "HTML & CSS", level: "95%" },
  { name: "PostgreSQL", level: "75%" },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-black text-white py-24 px-8">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          My <span className="text-blue-500">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {skills.map((skill) => (
            <div key={skill.name}>

              <div className="flex justify-between mb-2">
                <span className="font-semibold">{skill.name}</span>
                <span>{skill.level}</span>
              </div>

              <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">

                <div
                  className="h-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                  style={{ width: skill.level }}
                ></div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}