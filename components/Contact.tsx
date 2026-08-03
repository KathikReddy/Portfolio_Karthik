import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#030712] text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Contact <span className="text-blue-500">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <a
            href="mailto:challakarthikreddy34@gmail.com"
            className="flex items-center gap-5 bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition"
          >
            <FaEnvelope size={30} className="text-blue-500" />

            <div>
              <h3 className="font-bold">Email</h3>
              <p className="text-gray-400">
                challakarthikreddy34@gmail.com
              </p>
            </div>
          </a>

          <a
            href="tel:+919381151655"
            className="flex items-center gap-5 bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition"
          >
            <FaPhone size={30} className="text-green-500" />

            <div>
              <h3 className="font-bold">Phone</h3>
              <p className="text-gray-400">
                +91 9381151655
              </p>
            </div>
          </a>

          <a
            href="https://github.com/KathikReddy"
            target="_blank"
            className="flex items-center gap-5 bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition"
          >
            <FaGithub size={30} />

            <div>
              <h3 className="font-bold">GitHub</h3>
              <p className="text-gray-400">
                github.com/KathikReddy
              </p>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/karthik-reddy-challa"
            target="_blank"
            className="flex items-center gap-5 bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition"
          >
            <FaLinkedin size={30} className="text-blue-400" />

            <div>
              <h3 className="font-bold">LinkedIn</h3>
              <p className="text-gray-400">
                linkedin.com/in/karthik-reddy-challa
              </p>
            </div>
          </a>

        </div>

      </div>
    </section>
  );
}