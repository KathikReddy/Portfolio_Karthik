
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";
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
      className="h-full"
    >
      <Card className="group flex h-full flex-col overflow-hidden">
        <div className="relative h-56 overflow-hidden rounded-xl">
          {image ? (
            <>
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-5 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 text-center">
              <div className="rounded-2xl border border-blue-400/20 bg-blue-500/10 p-5">
                <FaCode className="text-4xl text-blue-400" />
              </div>
              <span className="text-lg font-semibold text-blue-100">
                {title}
              </span>
              <span className="text-xs uppercase tracking-widest text-blue-400">
                Software Development Project
              </span>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-1 flex-col">
          <h3 className="text-2xl font-bold">
            {title}
          </h3>

          <p className="mt-4 leading-7 text-gray-400">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {tech.map((item) => (
              <Badge key={item}>
                {item}
              </Badge>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            {github && github !== "#" && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-700"
              >
                <FaGithub />
                GitHub
              </a>
            )}

            {demo && demo !== "#" && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-gray-700 px-5 py-3 font-medium transition hover:border-blue-500 hover:text-blue-400"
              >
                <FaExternalLinkAlt />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
