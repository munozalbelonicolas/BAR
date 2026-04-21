"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/* ═══════════════════════════════════════════════════════
   🎯 TriptychSection — Componente reutilizable
   Cada columna del tríptico con hover, glow y animaciones
   ═══════════════════════════════════════════════════════ */

export interface TriptychSectionProps {
  /** Nombre del lugar */
  title: string;
  /** Subtítulo descriptivo */
  subtitle?: string;
  /**
   * 🔄 REEMPLAZAR: ruta a la imagen de fondo
   * Ejemplo: "/images/salon.png"
   */
  image: string;
  /**
   * 🔄 REEMPLAZAR: ruta al logo del lugar
   * Ejemplo: "/images/logo-salon.png"
   * Si no tenés logo, dejá vacío y se mostrará solo el título
   */
  logo?: string;
  /** URL de destino al hacer click */
  href: string;
  /** Color de acento para glow/neon (hex) */
  accentColor: string;
  /** Índice para stagger de animaciones (0, 1, 2) */
  index: number;
}

export default function TriptychSection({
  title,
  subtitle,
  image,
  logo,
  href,
  accentColor,
  index,
}: TriptychSectionProps) {
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Staggered entrance animation
  const containerVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.2,
        ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
      },
    },
  } as const;

  // Logo animation variants
  const logoVariants = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.2 + 0.4,
        ease: "easeOut" as const,
      },
    },
  } as const;

  // Title animation
  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.2 + 0.6,
        ease: "easeOut" as const,
      },
    },
  } as const;


  return (
    <motion.div
      ref={sectionRef}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ minHeight: "100vh" }}
    >
      <Link href={href} className="absolute inset-0 z-30" aria-label={`Ir a ${title}`}>
        <span className="sr-only">Ir a {title}</span>
      </Link>

      {/* ── Background Image ── */}
      {/* 🔄 REEMPLAZAR: Cambiar src por tu imagen personalizada */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{
          scale: isHovered ? 1.08 : 1,
        }}
        transition={{
          duration: 0.7,
          ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
        }}
      >
        <Image
          src={image}
          alt={`${title} background`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={index === 0}
          quality={85}
        />
      </motion.div>

      {/* ── Dark Overlay ── */}
      <motion.div
        className="absolute inset-0 z-10 overlay-gradient"
        animate={{
          opacity: isHovered ? 0.5 : 1,
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />

      {/* ── Accent Gradient (bottom glow) ── */}
      <motion.div
        className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(to top, ${accentColor}15 0%, transparent 40%)`,
        }}
        animate={{
          opacity: isHovered ? 1 : 0.4,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* ── Top accent line ── */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] z-20"
        style={{ background: accentColor }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scaleX: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />

      {/* ── Content ── */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full min-h-[100vh] md:min-h-screen px-6 py-12">
        {/* Logo */}
        {logo ? (
          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            className="mb-6"
          >
            {/* 🔄 REEMPLAZAR: Cambiar src por tu logo personalizado */}
            <motion.div
              animate={{
                filter: isHovered
                  ? `drop-shadow(0 0 25px ${accentColor}) drop-shadow(0 0 50px ${accentColor}80)`
                  : `drop-shadow(0 0 8px ${accentColor}40)`,
                scale: isHovered ? 1.12 : 1,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Image
                src={logo}
                alt={`${title} logo`}
                width={120}
                height={120}
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        ) : (
          /* Decorative element when no logo */
          <motion.div
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            className="mb-6"
          >
            <motion.div
              className="w-20 h-20 rounded-full border-2 flex items-center justify-center"
              style={{
                borderColor: accentColor,
                boxShadow: `0 0 20px ${accentColor}40`,
              }}
              animate={{
                boxShadow: isHovered
                  ? `0 0 40px ${accentColor}80, 0 0 80px ${accentColor}30`
                  : `0 0 20px ${accentColor}40`,
                scale: isHovered ? 1.15 : 1,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <motion.div
                className="w-3 h-3 rounded-full"
                style={{ background: accentColor }}
                animate={{
                  scale: isHovered ? [1, 1.4, 1] : 1,
                }}
                transition={{
                  duration: 1.5,
                  repeat: isHovered ? Infinity : 0,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </motion.div>
        )}

        {/* Title */}
        <motion.h2
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-center"
          style={{
            fontFamily: "var(--font-outfit)",
          }}
        >
          <motion.span
            animate={{
              textShadow: isHovered
                ? `0 0 30px ${accentColor}, 0 0 60px ${accentColor}60`
                : `0 0 10px ${accentColor}30`,
            }}
            transition={{ duration: 0.4 }}
          >
            {title}
          </motion.span>
        </motion.h2>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            className="mt-4 text-sm md:text-base text-white/60 tracking-[0.25em] uppercase font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <motion.span
              animate={{
                color: isHovered ? `${accentColor}` : "rgba(255,255,255,0.5)",
              }}
              transition={{ duration: 0.4 }}
            >
              {subtitle}
            </motion.span>
          </motion.p>
        )}

        {/* Decorative accent line */}
        <motion.div
          className="mt-6 h-[1px] rounded-full"
          style={{ background: accentColor }}
          animate={{
            width: isHovered ? 100 : 40,
            opacity: isHovered ? 1 : 0.5,
            boxShadow: isHovered
              ? `0 0 15px ${accentColor}, 0 0 30px ${accentColor}50`
              : "none",
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />

        {/* CTA Indicator */}
        <motion.div
          className="mt-8 flex items-center gap-2 text-xs tracking-[0.3em] uppercase font-light"
          style={{ fontFamily: "var(--font-inter)", color: `${accentColor}90` }}
          animate={{
            opacity: isHovered ? 1 : 0,
            y: isHovered ? 0 : 10,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <span>Explorar</span>
          <motion.span
            animate={{ x: isHovered ? [0, 5, 0] : 0 }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </motion.div>
      </div>
    </motion.div>
  );
}
