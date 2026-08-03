"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import AuroraBackground from "@/components/effects/AuroraBackground";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#030712] text-white">

      {/* Aurora Background */}
      <AuroraBackground />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-10">

        <div className="grid w-full items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge>
              👋 Welcome to my Portfolio
            </Badge>

            <h1 className="mt-8 text-6xl font-black leading-none lg:text-7xl">
              {portfolio.name}
            </h1>

            <div className="mt-6 h-12 text-3xl font-semibold text-blue-400">

              <TypeAnimation
                sequence={[
                  "Software Engineer",
                  2000,
                  "Full Stack Developer",
                  2000,
                  "AI / ML Enthusiast",
                  2000,
                ]}
                wrapper="span"
                speed={40}
                repeat={Infinity}
              />

            </div>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
              {portfolio.about}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href={portfolio.resume}
                download
              >
                <Button>
                  Download Resume
                </Button>
              </a>

              <a href="#contact">
                <Button variant="secondary">
                  Contact Me
                </Button>
              </a>

            </div>

            {/* Social Icons */}

            <div className="mt-10 flex gap-5">

              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gray-800 p-4 text-2xl transition-all duration-300 hover:scale-110 hover:bg-blue-600"
              >
                <FaGithub />
              </a>

              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gray-800 p-4 text-2xl transition-all duration-300 hover:scale-110 hover:bg-blue-600"
              >
                <FaLinkedin />
              </a>

              <a
                href={`mailto:${portfolio.email}`}
                className="rounded-full bg-gray-800 p-4 text-2xl transition-all duration-300 hover:scale-110 hover:bg-blue-600"
              >
                <FaEnvelope />
              </a>

            </div>

            {/* Stats */}

            <div className="mt-14 flex flex-wrap gap-10">

              {portfolio.stats.map((item) => (
                <div key={item.label}>

                  <h2 className="text-3xl font-bold text-blue-400">
                    {item.value}
                  </h2>

                  <p className="text-gray-500">
                    {item.label}
                  </p>

                </div>
              ))}

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -15, 0],
            }}
            transition={{
              opacity: {
                duration: 1,
              },
              scale: {
                duration: 1,
              },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="flex justify-center"
          >

            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-600 blur-3xl opacity-70"></div>

              <Image
                src="/images/profile.jpg"
                alt={portfolio.name}
                width={430}
                height={430}
                priority
                className="relative rounded-full border-4 border-blue-500 object-cover shadow-2xl"
              />

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}