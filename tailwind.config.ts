import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── NEXSURE BRAND COLORS ───────────────────────────────────────────────
      colors: {
        // Primary brand gradient: Nexsure blue
        nexsure: {
          50:  "#eff8ff",
          100: "#dbefff",
          200: "#b8e1ff",
          300: "#7dccff",
          400: "#4db8f0",
          500: "#1a9fe0",
          600: "#1a6cc8",  // Logo primary
          700: "#1558a8",
          800: "#164789",
          900: "#173c72",
          950: "#0f2548",
        },
        // Accent: circuit glow cyan
        circuit: {
          50:  "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#4db8f0",  // Logo secondary
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        },
        // Navy for dark elements (matches Insightlancer UI)
        navy: {
          50:  "#f0f4ff",
          100: "#dde7ff",
          200: "#c0d2ff",
          300: "#8aacff",
          400: "#567cff",
          500: "#2952ff",
          600: "#1a3cc8",
          700: "#1530a0",
          800: "#172a82",
          900: "#1a2966",  // Insightlancer dark navy
          950: "#0f1a40",
        },
        // Semantic
        success: { DEFAULT: "#22c55e", light: "#dcfce7", dark: "#15803d" },
        warning: { DEFAULT: "#f59e0b", light: "#fef3c7", dark: "#b45309" },
        error:   { DEFAULT: "#ef4444", light: "#fee2e2", dark: "#b91c1c" },
        info:    { DEFAULT: "#3b82f6", light: "#dbeafe", dark: "#1d4ed8" },
      },

      // ── FONTS ─────────────────────────────────────────────────────────────
      fontFamily: {
        sans:    ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        mono:    ["var(--font-jetbrains-mono)", "Consolas", "monospace"],
      },

      // ── FONT SIZES (8px baseline) ──────────────────────────────────────────
      fontSize: {
        "2xs": ["10px",  { lineHeight: "14px", letterSpacing: "0.05em" }],
        xs:    ["11px",  { lineHeight: "16px", letterSpacing: "0.02em" }],
        sm:    ["12.5px",{ lineHeight: "18px" }],
        base:  ["14px",  { lineHeight: "22px" }],
        md:    ["15px",  { lineHeight: "24px" }],
        lg:    ["16px",  { lineHeight: "24px", letterSpacing: "-0.01em" }],
        xl:    ["18px",  { lineHeight: "28px", letterSpacing: "-0.02em" }],
        "2xl": ["20px",  { lineHeight: "28px", letterSpacing: "-0.02em" }],
        "3xl": ["24px",  { lineHeight: "32px", letterSpacing: "-0.03em" }],
        "4xl": ["28px",  { lineHeight: "36px", letterSpacing: "-0.04em" }],
        "5xl": ["32px",  { lineHeight: "40px", letterSpacing: "-0.04em" }],
        "6xl": ["40px",  { lineHeight: "48px", letterSpacing: "-0.05em" }],
        "7xl": ["48px",  { lineHeight: "56px", letterSpacing: "-0.05em" }],
      },

      // ── SPACING (8px grid) ─────────────────────────────────────────────────
      spacing: {
        "0.5": "4px",  "1": "8px",  "1.5": "12px", "2": "16px",
        "2.5": "20px", "3": "24px", "3.5": "28px", "4": "32px",
        "5":   "40px", "6": "48px", "7": "56px",   "8": "64px",
        "9":   "72px", "10":"80px", "12":"96px",    "14":"112px",
        "16":  "128px","20":"160px","24":"192px",   "32":"256px",
      },

      // ── BORDER RADIUS ──────────────────────────────────────────────────────
      borderRadius: {
        "none": "0",
        "xs":   "4px",
        "sm":   "6px",
        DEFAULT:"8px",
        "md":   "10px",
        "lg":   "12px",
        "xl":   "16px",
        "2xl":  "20px",
        "3xl":  "24px",
        "4xl":  "32px",
        "full": "9999px",
      },

      // ── BOX SHADOWS ────────────────────────────────────────────────────────
      boxShadow: {
        "xs":  "0 1px 2px rgba(26,108,200,0.04)",
        "sm":  "0 1px 3px rgba(26,108,200,0.06), 0 1px 2px rgba(26,108,200,0.04)",
        DEFAULT:"0 2px 8px rgba(26,108,200,0.08), 0 1px 3px rgba(26,108,200,0.04)",
        "md":  "0 4px 16px rgba(26,108,200,0.1), 0 2px 6px rgba(26,108,200,0.04)",
        "lg":  "0 8px 32px rgba(26,108,200,0.12), 0 4px 12px rgba(26,108,200,0.06)",
        "xl":  "0 16px 48px rgba(26,108,200,0.14), 0 6px 20px rgba(26,108,200,0.08)",
        "2xl": "0 24px 64px rgba(26,108,200,0.18), 0 8px 24px rgba(26,108,200,0.1)",
        "card":"0 2px 12px rgba(26,108,200,0.08), 0 0 0 1px rgba(26,108,200,0.06)",
        "card-hover":"0 8px 32px rgba(26,108,200,0.16), 0 0 0 1px rgba(26,108,200,0.1)",
        "glow": "0 0 24px rgba(77,184,240,0.4)",
        "glow-sm":"0 0 12px rgba(77,184,240,0.25)",
        "inner":"inset 0 2px 4px rgba(26,108,200,0.06)",
        "none": "none",
      },

      // ── ANIMATIONS ─────────────────────────────────────────────────────────
      animation: {
        "fade-in":       "fadeIn 0.3s ease both",
        "fade-up":       "fadeUp 0.4s cubic-bezier(0.32, 0.72, 0, 1) both",
        "slide-in-right":"slideInRight 0.3s cubic-bezier(0.32, 0.72, 0, 1) both",
        "slide-in-left": "slideInLeft 0.3s cubic-bezier(0.32, 0.72, 0, 1) both",
        "slide-in-up":   "slideInUp 0.3s cubic-bezier(0.32, 0.72, 0, 1) both",
        "scale-in":      "scaleIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "spin-slow":     "spin 3s linear infinite",
        "pulse-glow":    "pulseGlow 2.5s ease infinite",
        "shimmer":       "shimmer 2s linear infinite",
        "bounce-soft":   "bounceSoft 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "circuit-pulse": "circuitPulse 3s ease infinite",
        "ping-slow":     "ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite",
        "progress":      "progress 1s ease both",
      },

      keyframes: {
        fadeIn:       { from: { opacity: "0" }, to: { opacity: "1" } },
        fadeUp:       { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        slideInRight: { from: { opacity: "0", transform: "translateX(20px)" }, to: { opacity: "1", transform: "translateX(0)" } },
        slideInLeft:  { from: { opacity: "0", transform: "translateX(-20px)" }, to: { opacity: "1", transform: "translateX(0)" } },
        slideInUp:    { from: { opacity: "0", transform: "translateY(20px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        scaleIn:      { from: { opacity: "0", transform: "scale(0.9)" }, to: { opacity: "1", transform: "scale(1)" } },
        pulseGlow:    {
          "0%, 100%": { boxShadow: "0 0 12px rgba(77,184,240,0.25)" },
          "50%":      { boxShadow: "0 0 28px rgba(77,184,240,0.5)" },
        },
        shimmer:      {
          from: { backgroundPosition: "-200% 0" },
          to:   { backgroundPosition: "200% 0" },
        },
        bounceSoft:   {
          "0%":   { transform: "scale(0.8)", opacity: "0" },
          "60%":  { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        circuitPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%":      { opacity: "1" },
        },
        progress: {
          from: { width: "0%" },
          to:   { width: "var(--progress-width, 50%)" },
        },
      },

      // ── TRANSITIONS ────────────────────────────────────────────────────────
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth": "cubic-bezier(0.32, 0.72, 0, 1)",
        "bounce": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },

      // ── BACKGROUNDS ────────────────────────────────────────────────────────
      backgroundImage: {
        "nexsure-gradient":  "linear-gradient(135deg, #1a6cc8 0%, #4db8f0 100%)",
        "circuit-gradient":  "linear-gradient(135deg, #1a6cc8 0%, #1a9fe0 50%, #4db8f0 100%)",
        "navy-gradient":     "linear-gradient(180deg, #1a2966 0%, #0f1a40 100%)",
        "card-shine":        "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)",
        "shimmer-gradient":  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)",
        "mesh":              "radial-gradient(at 40% 20%, rgba(26,108,200,0.1) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(77,184,240,0.08) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(26,108,200,0.06) 0px, transparent 50%)",
      },

      // ── Z-INDEX ────────────────────────────────────────────────────────────
      zIndex: {
        "0":   "0",  "10":  "10",  "20":  "20",   "30": "30",
        "40":  "40", "50":  "50",  "sidebar": "40", "topbar": "30",
        "modal":"60","toast":"70",  "tooltip": "80","overlay":"90",
        "max": "9999",
      },

      // ── SCREENS ────────────────────────────────────────────────────────────
      screens: {
        "xs":  "375px", "sm":  "640px", "md": "768px",
        "lg":  "1024px","xl":  "1280px","2xl":"1536px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [
    require("tailwindcss/plugin")(({ addUtilities, addComponents, theme }: any) => {
      addUtilities({
        ".text-balance":   { textWrap: "balance" },
        ".text-pretty":    { textWrap: "pretty" },
        ".scrollbar-hide": {
          "-ms-overflow-style": "none",
          "scrollbar-width":    "none",
          "&::-webkit-scrollbar": { display: "none" },
        },
        ".glass": {
          background:       "rgba(255, 255, 255, 0.8)",
          backdropFilter:   "blur(12px) saturate(180%)",
          WebkitBackdropFilter: "blur(12px) saturate(180%)",
          border:           "1px solid rgba(255, 255, 255, 0.3)",
        },
        ".glass-dark": {
          background:       "rgba(15, 26, 64, 0.8)",
          backdropFilter:   "blur(12px) saturate(180%)",
          WebkitBackdropFilter: "blur(12px) saturate(180%)",
          border:           "1px solid rgba(255, 255, 255, 0.1)",
        },
        ".gradient-text": {
          background:           "linear-gradient(135deg, #1a6cc8 0%, #4db8f0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor:  "transparent",
          backgroundClip:       "text",
        },
      });

      addComponents({
        ".btn-nexsure": {
          display:        "inline-flex",
          alignItems:     "center",
          gap:            "6px",
          padding:        "8px 16px",
          borderRadius:   "8px",
          fontWeight:     "600",
          fontSize:       "13px",
          background:     "linear-gradient(135deg, #1a6cc8 0%, #1a9fe0 100%)",
          color:          "#ffffff",
          border:         "none",
          cursor:         "pointer",
          transition:     "all 0.15s ease",
          boxShadow:      "0 2px 8px rgba(26,108,200,0.3)",
          "&:hover": {
            transform:  "translateY(-1px)",
            boxShadow:  "0 4px 16px rgba(26,108,200,0.4)",
          },
          "&:active": { transform: "scale(0.97)" },
        },
        ".card-nexsure": {
          background:   "#ffffff",
          borderRadius: "16px",
          border:       "1px solid rgba(26,108,200,0.08)",
          boxShadow:    "0 2px 12px rgba(26,108,200,0.08)",
          overflow:     "hidden",
          transition:   "all 0.2s ease",
          "&:hover": {
            boxShadow:  "0 8px 32px rgba(26,108,200,0.14)",
            transform:  "translateY(-2px)",
          },
        },
      });
    }),
  ],
};

export default config;
