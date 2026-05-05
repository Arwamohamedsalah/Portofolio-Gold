"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as any },
  }),
} satisfies Variants;

export const Motion = motion;

