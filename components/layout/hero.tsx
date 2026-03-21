"use client";
import { motion, Variants } from "framer-motion";
import GlowButton from "./glowbutton";
import { ArrowRight, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  // Variants for the parent container
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3, // each child appears 0.3s after the previous
      },
    },
  };

  // Variants for each card
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative pt-44 pb-32 min-h-screen flex items-center">
      {/* Background Image + Blur */}
      <div className="fixed inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2670&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[6px]" />
      </div>

      {/* Content */}
      <motion.div
        className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left text card */}
        <motion.div variants={cardVariants}>
          <h4 className="text-cyan-400 font-bold uppercase tracking-[0.4em] text-xs mb-6">
            Welcome To MedPro
          </h4>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight mb-8 tracking-tighter">
            Premium Healthcare <br />
            <span className="text-white/40 italic">With Modern Precision</span>
          </h1>

          <p className="text-white/60 text-lg mb-10 max-w-md">
            Secure, digital & intelligent hospital management platform. Book
            appointments, manage records & consult experts seamlessly.
          </p>

          <div className="flex gap-5">
            <Link href="/auth/signup" passHref>
              <GlowButton>
                Book Appointment <ArrowRight size={18} />
              </GlowButton>
            </Link>
          </div>
        </motion.div>

        {/* Right image card */}
        <motion.div variants={cardVariants}>
          <div className="rounded-[3rem] overflow-hidden border border-white/10 backdrop-blur-xl bg-white/5 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1615770922480-0b9ae80afeba?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              className="w-full h-[550px] object-cover opacity-80"
              alt="Hospital"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
