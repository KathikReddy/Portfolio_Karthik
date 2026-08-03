import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-black py-12 text-white">

      <div className="mx-auto max-w-7xl px-6">

        <div className="flex flex-col items-center gap-5">

          <h2 className="text-3xl font-bold">
            {portfolio.name}
          </h2>

          <p className="text-gray-400">
            {portfolio.role}
          </p>

          <div className="flex gap-6 text-2xl">

            <a href={portfolio.github}>
              <FaGithub />
            </a>

            <a href={portfolio.linkedin}>
              <FaLinkedin />
            </a>

            <a href={`mailto:${portfolio.email}`}>
              <FaEnvelope />
            </a>

          </div>

          <p className="text-sm text-gray-500 mt-6">
            © {new Date().getFullYear()} {portfolio.name}.
            Built with ❤️ using Next.js, React & Tailwind CSS.
          </p>

        </div>

      </div>

    </footer>
  );
}