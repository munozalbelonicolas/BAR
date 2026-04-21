"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/* ═══════════════════════════════════════════════════════
   🎪 SALÓN — Página de destino
   🔄 Reemplazar contenido placeholder con tu información
   ═══════════════════════════════════════════════════════ */

export default function SalonPage() {
  const accentColor = "#c084fc";

  return (
    <div className="subpage-hero">
      {/* Background Image */}
      {/* 🔄 REEMPLAZAR: Cambiar src por tu imagen del salón */}
      <Image
        src="/images/salon.png"
        alt="Salón de fiestas"
        fill
        className="object-cover"
        priority
        quality={85}
      />

      {/* Content */}
      <div className="subpage-content">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors duration-300 mb-12"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <span>←</span>
            <span>Volver al inicio</span>
          </Link>
        </motion.div>

        {/* Logo placeholder */}
        {/* 🔄 REEMPLAZAR: Descomentar y agregar tu logo
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <Image
            src="/images/logo-salon.png"
            alt="Logo Salón"
            width={150}
            height={150}
            className="object-contain"
          />
        </motion.div>
        */}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-4"
          style={{
            fontFamily: "var(--font-outfit)",
            textShadow: `0 0 40px ${accentColor}, 0 0 80px ${accentColor}50`,
          }}
        >
          Salón
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-lg md:text-xl text-white/60 tracking-[0.2em] uppercase font-light mb-8"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Eventos & Celebraciones
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mx-auto h-[1px] w-24 mb-10"
          style={{
            background: accentColor,
            boxShadow: `0 0 15px ${accentColor}`,
          }}
        />

        {/* 🔄 REEMPLAZAR: Agregar tu contenido real aquí */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="max-w-lg mx-auto"
        >
          <p className="text-white/50 text-base leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
            {/* 🔄 REEMPLAZAR: Tu descripción del salón */}
            Espacio premium para tus eventos más exclusivos.
            Capacidad, servicios y una atmósfera única para crear
            momentos inolvidables.
          </p>
        </motion.div>

        {/* CTA Buttons placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          {/* 🔄 REEMPLAZAR: Agregar tus botones de acción */}
          <button
            className="px-8 py-3 rounded-full text-sm tracking-[0.15em] uppercase font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${accentColor}, ${accentColor}80)`,
              boxShadow: `0 0 20px ${accentColor}40`,
              fontFamily: "var(--font-inter)",
            }}
          >
            Reservar
          </button>
          <button
            className="px-8 py-3 rounded-full text-sm tracking-[0.15em] uppercase font-medium border transition-all duration-300 hover:scale-105"
            style={{
              borderColor: `${accentColor}50`,
              color: accentColor,
              fontFamily: "var(--font-inter)",
            }}
          >
            Conocer más
          </button>
        </motion.div>
      </div>
    </div>
  );
}
