"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Badge from "./Badge";
import Card from "./Card";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  tech,
  github,
  demo,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden group">

        {/* Project Image */}

        <div className="relative h-56 overflow-hidden rounded-xl">

          <Image
            src={image}
            alt={title}
            fill
            className="
              object-cover
              transition-transform
              duration-500
              group-hover:scale-110
            "
          />

          {/* Gradient Overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

        </div>

        {/* Content */}

        <div className="mt-6">

          <h3 className="text-2xl font-bold">
            {title}
          </h3>

          <p className="mt-4 text-gray-400 leading-7">
            {description}
          </p>

          {/* Tech Stack */}

          <div className="mt-6 flex flex-wrap gap-2">

            {tech.map((item) => (
              <Badge key={item}>
                {item}
              </Badge>
            ))}

          </div>

          {/* Buttons */}

          <div className="mt-8 flex gap-4">

            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                rounded-xl
                bg-blue-600
                px-5 py-3
                font-medium
                transition
                hover:bg-blue-700
              "
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                rounded-xl
                border border-gray-700
                px-5 py-3
                font-medium
                transition
                hover:border-blue-500
                hover:text-blue-400
              "
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>

          </div>

        </div>

      </Card>
    </motion.div>
  );
}