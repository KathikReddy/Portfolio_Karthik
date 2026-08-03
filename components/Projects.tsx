"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { portfolio } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#020617] py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          title="Featured"
          highlight="Projects"
        />

        <div className="grid gap-10 lg:grid-cols-3">

          {portfolio.projects.map((project, index) => (

            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * .15,
              }}
            >

              <ProjectCard
                {...project}
              />

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}