"use client";

import Image from "next/image";
import { motion } from "framer-motion";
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
  logo,
  verify = "#",
}: CertificateProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="group h-full">

        <div className="flex items-center gap-4">

          <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-white p-2">
            <Image
              src={logo}
              alt={issuer}
              fill
              className="object-contain p-2"
            />
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              {title}
            </h3>

            <p className="text-gray-400">
              {issuer}
            </p>
          </div>

        </div>

        <div className="mt-8">

          <a
            href={verify}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              rounded-xl
              bg-blue-600
              px-5
              py-3
              font-medium
              transition
              hover:bg-blue-700
            "
          >
            View Certificate →
          </a>

        </div>

      </Card>
    </motion.div>
  );
}