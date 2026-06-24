"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, type HTMLMotionProps } from "framer-motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const techBadges = [
  {
    name: "HTML5",
    icon: "html",
    className: "left-[18%] top-[15%]",
    delay: 0.2,
    hideMobile: false,
  },
  {
    name: "CSS3",
    icon: "css",
    className: "right-[18%] top-[15%]",
    delay: 0.35,
    hideMobile: false,
  },
  {
    name: "JavaScript",
    icon: "js",
    className: "left-[7%] top-[47%]",
    delay: 0.5,
    hideMobile: true,
  },
  {
    name: "React",
    icon: "react",
    className: "right-[7%] top-[47%]",
    delay: 0.65,
    hideMobile: false,
  },
  {
    name: "Next.js",
    icon: "next",
    className: "left-[18%] bottom-[15%]",
    delay: 0.8,
    hideMobile: false,
  },
  {
    name: "Figma",
    icon: "figma",
    className: "right-[18%] bottom-[15%]",
    delay: 0.95,
    hideMobile: true,
  },
];

const slideFromLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

function AnimatedButton({
  children,
  className = "",
  ...props
}: HTMLMotionProps<"button"> & {
  className?: string;
}) {
  return (
    <motion.button
      {...props}
      whileHover={{
        scale: 1.045,
        boxShadow: "0 18px 48px rgba(255, 106, 0, 0.36)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`inline-flex items-center justify-center rounded-full bg-[#ff6a00] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(255,106,0,0.28)] transition-colors hover:bg-[#ff7a18] ${className}`}
    >
      {children}
    </motion.button>
  );
}

function Header() {
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ opacity: 0, y: -22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
      className="relative z-30 grid items-center gap-4 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr]"
    >
      <LogoWordmark />

      <nav
        className="order-3 flex w-full max-w-[520px] flex-wrap items-center justify-center gap-1 rounded-full border border-white/15 bg-white/[0.055] p-1.5 text-sm text-[#b8b8b8] shadow-2xl shadow-black/25 backdrop-blur-2xl sm:col-span-2 sm:justify-self-center lg:order-none lg:col-span-1 lg:w-auto lg:flex-nowrap"
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-full px-3.5 py-2 transition duration-300 hover:bg-white/[0.08] hover:text-white sm:px-4 ${
              pathname === item.href
                ? "bg-[#ff6a00]/15 text-[#ff9a3d] shadow-[0_0_24px_rgba(255,106,0,0.22)]"
                : ""
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <AnimatedButton className="h-10 px-5 py-0 justify-self-end whitespace-nowrap sm:h-11">
        Hire me
      </AnimatedButton>
    </motion.header>
  );
}

function LogoWordmark() {
  return (
    <Link
      href="/"
      className="group relative isolate flex items-center justify-self-start"
      aria-label="Awais homepage"
    >
      <span className="sr-only">awais.</span>
      <span className="flex items-center gap-[0.08em] text-[1.35rem] font-black lowercase leading-none tracking-[0.12em] text-white transition duration-300 group-hover:text-white">
        {["a", "w", "a", "i", "s"].map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            className="relative inline-block skew-x-[-7deg] drop-shadow-[0_0_14px_rgba(255,255,255,0.08)]"
          >
            {letter}
            {index === 1 || index === 3 ? (
              <span className="absolute -right-0.5 top-0 h-1.5 w-2.5 skew-x-[-18deg] bg-[#ff6a00]/85 opacity-80 transition duration-300 group-hover:shadow-[0_0_14px_rgba(255,106,0,0.65)]" />
            ) : null}
          </span>
        ))}
        <span className="ml-0.5 text-[#ff6a00] transition duration-300 group-hover:drop-shadow-[0_0_14px_rgba(255,106,0,0.95)]">
          .
        </span>
      </span>
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-[#ff6a00] to-transparent transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

function TechIcon({ icon }: { icon: string }) {
  if (icon === "html") {
    return (
      <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
        <path fill="#ff6a00" d="M6 3h20l-1.8 21.2L16 29l-8.2-4.8L6 3Z" />
        <path fill="#ff9a3d" d="M16 5v21.2l6.1-3.5L23.6 5H16Z" />
        <text
          x="16"
          y="21"
          fill="#fff"
          fontSize="13"
          fontWeight="900"
          textAnchor="middle"
        >
          5
        </text>
      </svg>
    );
  }

  if (icon === "css") {
    return (
      <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
        <path fill="#ff6a00" d="M6 3h20l-1.8 21.2L16 29l-8.2-4.8L6 3Z" />
        <path fill="#ff9a3d" d="M16 5v21.2l6.1-3.5L23.6 5H16Z" />
        <text
          x="16"
          y="21"
          fill="#fff"
          fontSize="13"
          fontWeight="900"
          textAnchor="middle"
        >
          3
        </text>
      </svg>
    );
  }

  if (icon === "js") {
    return (
      <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
        <rect width="24" height="24" x="4" y="4" rx="4" fill="#ff9a3d" />
        <path fill="#120804" d="M12.2 21.6c.5.9 1.1 1.5 2.3 1.5 1 0 1.6-.5 1.6-2.3v-8.4h2.5v8.5c0 3.1-1.8 4.5-4.3 4.5-2.3 0-3.6-1.2-4.3-2.7l2.2-1.1Zm8 0c.7 1.1 1.6 1.8 3.1 1.8 1.3 0 2.1-.6 2.1-1.5 0-1-.8-1.4-2.3-2l-.8-.3c-2.3-1-3.8-2.2-3.8-4.7 0-2.4 1.8-4.2 4.6-4.2 2 0 3.4.7 4.5 2.5l-2.1 1.3c-.6-1-1.2-1.4-2.3-1.4-1 0-1.7.6-1.7 1.4 0 1 .6 1.3 2.1 2l.8.3c2.7 1.2 4.2 2.3 4.2 5 0 2.8-2.2 4.4-5.2 4.4-2.9 0-4.8-1.4-5.7-3.2l2.3-1.4Z" transform="scale(.82) translate(1.6 1.2)" />
      </svg>
    );
  }

  if (icon === "react") {
    return (
      <svg viewBox="0 0 32 32" className="size-5" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="2.7" fill="#ff9a3d" />
        <ellipse cx="16" cy="16" rx="11" ry="4.4" stroke="#ff9a3d" strokeWidth="1.8" />
        <ellipse cx="16" cy="16" rx="11" ry="4.4" stroke="#ff9a3d" strokeWidth="1.8" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="11" ry="4.4" stroke="#ff9a3d" strokeWidth="1.8" transform="rotate(120 16 16)" />
      </svg>
    );
  }

  if (icon === "next") {
    return (
      <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
        <circle cx="16" cy="16" r="12" fill="#fff" />
        <path fill="#050505" d="M10.4 10.3h3.2l6.4 9.7v-9.7h2v13h-3.1l-6.5-9.9v9.9h-2v-13Zm11.2 10.8 1.4 2.2 1.2.1-2.6-3.8v1.5Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="size-5" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="#ff6a00" />
      <circle cx="20" cy="8" r="4" fill="#ff9a3d" />
      <circle cx="12" cy="16" r="4" fill="#ff9a3d" />
      <circle cx="20" cy="16" r="4" fill="#ff6a00" />
      <circle cx="12" cy="24" r="4" fill="#ff6a00" />
    </svg>
  );
}

function FloatingBadge({
  name,
  icon,
  className,
  delay,
  hideMobile,
}: {
  name: string;
  icon: string;
  className: string;
  delay: number;
  hideMobile: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -8, 0],
        rotate: [-2, 2, -2],
      }}
      whileHover={{
        scale: 1.06,
        boxShadow: "0 14px 38px rgba(255, 106, 0, 0.22)",
      }}
      transition={{
        opacity: { duration: 0.55, delay },
        scale: { duration: 0.55, delay },
        y: {
          duration: 4.6 + delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
        rotate: {
          duration: 5.2 + delay,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
      className={`absolute z-20 grid size-11 place-items-center rounded-2xl border border-white/15 bg-[#090604]/78 text-white shadow-[0_10px_34px_rgba(0,0,0,0.34)] backdrop-blur-xl transition hover:border-[#ff9a3d]/45 sm:size-12 ${className} ${
        hideMobile ? "hidden sm:grid" : ""
      }`}
      aria-label={name}
    >
      <TechIcon icon={icon} />
    </motion.div>
  );
}

function DecorativeShape({
  position,
}: {
  position: "top-right" | "bottom-left";
}) {
  const isTop = position === "top-right";

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.86, rotate: isTop ? 8 : -10 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: isTop ? [8, 13, 8] : [-10, -15, -10],
        y: isTop ? [0, -7, 0] : [0, 8, 0],
      }}
      transition={{
        opacity: { duration: 0.8, delay: isTop ? 0.45 : 0.7 },
        scale: { duration: 0.8, delay: isTop ? 0.45 : 0.7 },
        rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
      }}
      className={`pointer-events-none absolute z-10 ${
        isTop
          ? "-right-16 top-24 h-32 w-44 sm:-right-20 sm:h-40 sm:w-56 lg:-right-24 lg:top-24 lg:h-48 lg:w-64"
          : "-bottom-8 -left-12 h-32 w-48 sm:h-40 sm:w-60 lg:-bottom-10 lg:-left-16 lg:h-48 lg:w-72"
      }`}
    >
      <div className="absolute inset-0 bg-[#ff6a00]/24 blur-2xl [clip-path:polygon(7%_48%,34%_18%,59%_30%,90%_4%,72%_45%,96%_58%,55%_77%,31%_66%,0_96%,20%_55%)]" />
      <svg
        viewBox="0 0 320 220"
        className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_20px_48px_rgba(255,106,0,0.2)]"
      >
        <defs>
          <linearGradient id={`energy-${position}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="24%" stopColor="#ffb166" />
            <stop offset="58%" stopColor="#ff6a00" />
            <stop offset="100%" stopColor="#6f2b00" />
          </linearGradient>
          <linearGradient id={`edge-${position}`} x1="0" x2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(255,154,61,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d={
            isTop
              ? "M295 18 C226 8 219 70 162 66 C105 62 102 112 45 126 C91 137 122 128 153 151 C197 184 240 154 300 180 C263 136 266 100 307 66 C273 65 261 44 295 18Z"
              : "M17 174 C80 196 99 139 151 149 C205 160 224 106 281 91 C232 82 203 93 170 70 C125 39 84 70 22 41 C61 87 55 122 17 174Z"
          }
          fill={`url(#energy-${position})`}
          fillOpacity={isTop ? "0.72" : "0.82"}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
          initial={{ pathLength: 0.2 }}
          animate={{ pathLength: [0.2, 1, 0.75] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <path
          d={
            isTop
              ? "M264 48 C218 48 205 92 158 94 C116 96 94 116 62 140"
              : "M47 151 C91 150 112 112 157 111 C203 110 222 82 259 70"
          }
          fill="none"
          stroke={`url(#edge-${position})`}
          strokeLinecap="round"
          strokeWidth="7"
          opacity="0.62"
        />
        <path
          d={
            isTop
              ? "M243 77 C204 83 192 118 152 121 C118 124 104 141 80 158"
              : "M72 129 C108 124 124 95 160 92 C194 88 211 70 238 54"
          }
          fill="none"
          stroke="rgba(255,255,255,0.35)"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
    </motion.div>
  );
}

function ProfileGlassCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 1.08 }}
      whileHover={{
        y: -3,
        boxShadow: "0 20px 58px rgba(255, 106, 0, 0.16)",
      }}
      className="mt-6 w-full max-w-[360px] rounded-3xl border border-white/15 bg-white/[0.055] p-4 text-left shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl sm:mt-8"
    >
      <div className="mb-3 flex size-8 items-center justify-center rounded-full border border-[#ff9a3d]/25 bg-[#ff6a00]/10 text-lg font-semibold text-[#ff9a3d]">
        &ldquo;
      </div>
      <p className="text-sm leading-6 text-white/86">
        Creating clean, modern, and user-focused digital experiences.
      </p>
      <div className="mt-4 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#ff6a00] to-[#ff9a3d] text-sm font-bold text-white shadow-[0_0_28px_rgba(255,106,0,0.32)]">
          A
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Awais</p>
          <p className="text-xs text-[#b8b8b8]">Web Developer</p>
        </div>
      </div>
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <div
      className="relative mx-auto flex min-h-[330px] w-full max-w-[520px] items-center justify-center overflow-hidden sm:min-h-[430px] lg:min-h-[520px] lg:max-w-[590px]"
    >
      <div className="absolute inset-x-10 top-[18%] h-[56%] rounded-full bg-[radial-gradient(circle,rgba(255,106,0,0.22)_0%,rgba(255,106,0,0.11)_34%,transparent_70%)] blur-xl" />
      <div className="absolute bottom-[8%] h-16 w-[62%] rounded-full bg-[radial-gradient(ellipse,rgba(255,106,0,0.34)_0%,rgba(255,154,61,0.13)_46%,transparent_72%)] blur-xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        {[58, 70, 82].map((size, index) => (
          <motion.div
            key={size}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1], scale: 1 }}
            transition={{
              duration: 0.9,
              ease: "easeOut",
              delay: 0.56 + index * 0.16,
            }}
            className="absolute rounded-full border border-[#ff9a3d]/10"
            style={{
              width: `${size}%`,
              height: `${size}%`,
              borderColor:
                index === 2
                  ? "rgba(95,43,13,0.42)"
                  : "rgba(255,154,61,0.11)",
            }}
          />
        ))}
      </div>

      {techBadges.map((badge) => (
        <FloatingBadge key={badge.name} {...badge} />
      ))}

      <motion.div
        initial={{ opacity: 1, y: 320, scale: 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
        className="relative z-10 w-[75%] max-w-[380px] drop-shadow-[0_34px_70px_rgba(0,0,0,0.55)] sm:w-[72%] lg:max-w-[430px]"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.1,
          }}
        >
          <Image
            src="/developer-cutout.webp"
            alt="Smiling 3D web developer wearing an orange jacket"
            width={720}
            height={720}
            priority
            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 42vw, 430px"
            className="h-auto w-full object-contain"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="grid flex-1 items-center gap-8 py-8 sm:py-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:py-0">
      <div className="relative z-20 flex flex-col items-center text-center lg:items-start lg:text-left">
        <motion.p
          variants={slideFromLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.28 }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#ff9a3d] sm:text-sm"
        >
          Hey, I am Awais
        </motion.p>

        <motion.h1
          variants={slideFromLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.78, ease: "easeOut", delay: 0.42 }}
          className="max-w-[560px] text-4xl font-semibold leading-[0.98] tracking-normal text-white drop-shadow-[0_0_24px_rgba(255,106,0,0.18)] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Web developer
        </motion.h1>

        <motion.p
          variants={slideFromLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.72, ease: "easeOut", delay: 0.58 }}
          className="mt-5 max-w-[500px] text-base leading-7 text-[#b8b8b8] sm:mt-6 sm:text-lg sm:leading-8"
        >
          I create modern, responsive, and high-performance websites with clean
          code and smooth user experiences.
        </motion.p>

        <motion.div
          variants={slideFromLeft}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.68, ease: "easeOut", delay: 0.74 }}
          className="mt-8 flex justify-center lg:justify-start"
        >
          <AnimatedButton className="h-12 px-8 text-base">Hire me</AnimatedButton>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: "easeOut", delay: 0.9 }}
          className="mt-9 h-px w-full max-w-[390px] origin-center bg-gradient-to-r from-transparent via-[#ff6a00]/55 to-transparent lg:origin-left lg:bg-gradient-to-r lg:from-[#ff6a00]/60 lg:via-white/16 lg:to-transparent"
        />

        <ProfileGlassCard />
      </div>

      <HeroVisual />
    </section>
  );
}

export default function Home() {
  return (
    <section className="min-h-screen overflow-hidden bg-black px-3 py-4 text-white sm:px-6 sm:py-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(255,106,0,0.14),transparent_28%),radial-gradient(circle_at_78%_78%,rgba(255,154,61,0.1),transparent_30%),linear-gradient(135deg,#050505_0%,#0b0705_45%,#120804_100%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.955, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[1320px] items-center sm:min-h-[calc(100vh-4rem)]"
      >
        <div className="absolute inset-x-8 top-12 h-[78%] rounded-[2rem] bg-[#ff6a00]/18 blur-[86px]" />
        <div className="relative flex w-full flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(145deg,rgba(5,5,5,0.97),rgba(11,7,5,0.95)_48%,rgba(18,8,4,0.96))] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.72)] backdrop-blur sm:p-7 lg:h-[680px] lg:p-9">
          <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-[#ff6a00]/22 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-12 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(120deg,rgba(255,255,255,0.105),transparent_26%,transparent_74%,rgba(255,106,0,0.07))]" />
          <DecorativeShape position="top-right" />
          <DecorativeShape position="bottom-left" />

          <Header />
          <Hero />
        </div>
      </motion.div>
    </section>
  );
}
