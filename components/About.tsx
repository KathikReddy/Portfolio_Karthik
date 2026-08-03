import { GraduationCap, Code2, BrainCircuit, MapPin } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#030712] text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          About <span className="text-blue-500">Me</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-bold mb-6">
              Passionate Software Developer
            </h3>

            <p className="text-gray-300 text-lg leading-8">
              I'm <span className="text-white font-semibold">Karthik Reddy</span>,
              a Computer Science and Engineering student at KL University.

              I enjoy building scalable web applications using
              Java, Python, React, Spring Boot and FastAPI.

              My interests include Artificial Intelligence,
              Full Stack Development and Cloud Computing.

              I'm continuously improving my problem-solving skills
              while building impactful software projects.
            </p>

          </div>

          {/* Right */}

          <div className="grid sm:grid-cols-2 gap-6">

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-blue-500 transition">

              <GraduationCap className="text-blue-500 mb-4" size={40}/>

              <h3 className="font-bold text-xl">
                Education
              </h3>

              <p className="text-gray-400 mt-3">
                B.Tech CSE
              </p>

              <p className="text-gray-400">
                KL University
              </p>

              <p className="text-blue-400 mt-2">
                CGPA 8.62
              </p>

            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-blue-500 transition">

              <Code2 className="text-blue-500 mb-4" size={40}/>

              <h3 className="font-bold text-xl">
                Development
              </h3>

              <p className="text-gray-400 mt-3">
                Full Stack
              </p>

              <p className="text-gray-400">
                REST APIs
              </p>

            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-blue-500 transition">

              <BrainCircuit className="text-blue-500 mb-4" size={40}/>

              <h3 className="font-bold text-xl">
                Interests
              </h3>

              <p className="text-gray-400 mt-3">
                AI / ML
              </p>

              <p className="text-gray-400">
                Cloud Computing
              </p>

            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-blue-500 transition">

              <MapPin className="text-blue-500 mb-4" size={40}/>

              <h3 className="font-bold text-xl">
                Location
              </h3>

              <p className="text-gray-400 mt-3">
                Andhra Pradesh
              </p>

              <p className="text-gray-400">
                India
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}