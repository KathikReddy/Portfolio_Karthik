
"use client";

import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import Card from "./Card";

type CertificateProps = {
  title: string;
  issuer: string;
  logo: string;
  verify?: string;
};

export default function CertificateCard({
  title,
  issuer,
  verify = "#",
}: CertificateProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col">

        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10">
            <FaAward className="text-3xl text-blue-400" />
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              {title}
            </h3>

            <p className="mt-1 text-gray-400">
              {issuer}
            </p>
          </div>

        </div>

        <div className="mt-auto pt-8">

          {verify && verify !== "#" && (
            <a
              href={verify}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-700"
            >
              View Certificate
              <FaExternalLinkAlt className="text-xs" />
            </a>
          )}

        </div>

      </Card>
    </motion.div>
  );
}
