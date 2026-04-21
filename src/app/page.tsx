"use client";

import { motion, AnimatePresence } from "framer-motion";
import TriptychSection from "@/components/TriptychSection";
import AmbientParticles from "@/components/AmbientParticles";

/* ═══════════════════════════════════════════════════════
   🏠 HOME — Landing Page Principal (Tríptico)
   3 columnas verticales: Salón · Bar · Boliche
   ═══════════════════════════════════════════════════════ */

/*
  🔄 CONFIGURACIÓN DE SECCIONES
  ─────────────────────────────
  Para personalizar cada sección, modificá los siguientes campos:
  - title: nombre de tu local
  - subtitle: descripción breve
  - image: ruta a tu imagen de fondo (colocar en /public/images/)
  - logo: ruta a tu logo (colocar en /public/images/) — si no tenés, dejá undefined
  - href: URL de destino
  - accentColor: color de acento en formato hex
*/

interface SectionConfig {
  title: string;
  subtitle: string;
  image: string;
  logo?: string;  // 🔄 Descomentar cuando tengas tu logo
  href: string;
  accentColor: string;
}

const sections: SectionConfig[] = [
  {
    title: "Salón",                          // 🔄 REEMPLAZAR: nombre de tu salón
    subtitle: "Eventos & Celebraciones",     // 🔄 REEMPLAZAR: subtítulo
    image: "/images/salon.png",              // 🔄 REEMPLAZAR: tu imagen de fondo
    logo: undefined,                         // 🔄 REEMPLAZAR: "/images/logo-salon.png"
    href: "/salon",
    accentColor: "#c084fc",                  // Violeta
  },
  {
    title: "Bar",                            // 🔄 REEMPLAZAR: nombre de tu bar
    subtitle: "Cocktails & Experiencias",    // 🔄 REEMPLAZAR: subtítulo
    image: "/images/bar.png",               // 🔄 REEMPLAZAR: tu imagen de fondo
    logo: undefined,                         // 🔄 REEMPLAZAR: "/images/logo-bar.png"
    href: "/bar",
    accentColor: "#22d3ee",                  // Cyan
  },
  {
    title: "Boliche",                        // 🔄 REEMPLAZAR: nombre de tu boliche
    subtitle: "Música & Noche",              // 🔄 REEMPLAZAR: subtítulo
    image: "/images/boliche.png",           // 🔄 REEMPLAZAR: tu imagen de fondo
    logo: undefined,                         // 🔄 REEMPLAZAR: "/images/logo-boliche.png"
    href: "/boliche",
    accentColor: "#f472b6",                  // Magenta
  },
];

export default function HomePage() {
  return (
    <AnimatePresence>
      <main className="relative w-full min-h-screen bg-[#050507]">
        {/* Ambient floating particles */}
        <AmbientParticles count={25} />

        {/* Triptych Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 w-full min-h-screen">
          {sections.map((section, idx) => (
            <TriptychSection
              key={section.href}
              title={section.title}
              subtitle={section.subtitle}
              image={section.image}
              logo={section.logo}
              href={section.href}
              accentColor={section.accentColor}
              index={idx}
            />
          ))}
        </div>

        {/* Neon divider lines (desktop only) */}
        <div className="hidden md:block">
          <div className="neon-divider" style={{ left: "33.333%" }} />
          <div className="neon-divider" style={{ left: "66.666%" }} />
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050507] to-transparent z-10 pointer-events-none" />
      </main>
    </AnimatePresence>
  );
}
