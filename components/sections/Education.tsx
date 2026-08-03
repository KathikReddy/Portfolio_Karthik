"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionTitle from "@/components/ui/SectionTitle";
import { portfolio } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#020617] py-28 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">

        <SectionTitle
          title="My"
          highlight="Education"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="border border-blue-500/30">

            <div className="flex flex-col md:flex-row items-start gap-8">

              <div className="rounded-full bg-blue-600 p-5">
                <GraduationCap size={40} />
              </div>

              <div className="flex-1">

                <h2 className="text-3xl font-bold">
                  {portfolio.education.college}
                </h2>

                <p className="mt-2 text-xl text-blue-400">
                  {portfolio.education.degree}
                </p>

                <div className="mt-6 flex flex-wrap gap-6">

                  <div className="flex items-center gap-2">
                    <Calendar className="text-blue-400" />
                    {portfolio.education.duration}
                  </div>

                  <div className="flex items-center gap-2">
                    <Award className="text-yellow-400" />
                    CGPA : {portfolio.education.cgpa}
                  </div>

                </div>

              </div>

            </div>

          </Card>
        </motion.div>

      </div>
    </section>
  );
}