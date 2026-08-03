"use client";

import { motion } from "framer-motion";

import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";

import {
  FaJava,
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaAws,
  FaDatabase,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiJavascript,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: FaJava },
  { name: "Python", icon: FaPython },
  { name: "React", icon: FaReact },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "FastAPI", icon: SiFastapi },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "MySQL", icon: SiMysql },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Docker", icon: FaDocker },
  { name: "AWS", icon: FaAws },
  { name: "Oracle Cloud", icon: FaDatabase },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
];

export default function TechStack() {
  return (
    <section
      id="skills"
      className="bg-[#020617] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          title="Tech"
          highlight="Stack"
        />

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.4,
                }}
              >
                <Card
                  className="
                    flex flex-col items-center
                    py-8
                    hover:-translate-y-3
                    transition-all duration-300
                  "
                >
                  <Icon className="text-5xl text-blue-500" />

                  <h3 className="mt-5 text-lg font-semibold">
                    {skill.name}
                  </h3>
                </Card>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}