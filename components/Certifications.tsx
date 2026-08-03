"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import CertificateCard from "@/components/ui/CertificateCard";
import { portfolio } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[#030712] py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          title="Professional"
          highlight="Certifications"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {portfolio.certifications.map((certificate, index) => (

            <motion.div
              key={certificate.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
              }}
            >
              <CertificateCard
                {...certificate}
              />
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}