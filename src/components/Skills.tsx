"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useAnimation, useMotionValue, useSpring, useTransform } from "framer-motion";

// Interactive Count-Up component
function Counter({ target, suffix, decimals = 0 }: { target: number; suffix: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number | null = null;
    const duration = 1200;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = easeProgress * target;
      
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    const frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <div ref={ref} className="font-serif text-[1.8rem] sm:text-[2.4rem] text-[var(--color-primary)]">
      {decimals > 0 ? count.toFixed(decimals) : Math.round(count)}
      {suffix}
    </div>
  );
}

export function About() {
  const avatarRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(avatarRef, { once: true, margin: "-100px" });
  
  // 3D perspective mouse tilt effect for the designer illustration
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 900) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 max-w-[1200px] mx-auto z-10 relative h-auto">
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex items-baseline gap-4 sm:gap-6 mb-6 sm:mb-8"
      >
        <span className="text-sm uppercase tracking-[3px] text-[var(--color-primary)] font-bold">01</span>
        <h2 className="font-serif font-normal text-[clamp(1.9rem,4vw,3.2rem)] text-[var(--foreground)]">
          The person behind the pixels
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start justify-items-center max-w-[1080px] mx-auto">
        {/* Left Column Text */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-3 sm:space-y-3.5 max-w-[560px] w-full mx-auto flex flex-col justify-start"
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col gap-3.5"
          >
            <p className="font-serif text-[1.25rem] sm:text-[1.375rem] font-medium leading-[1.4] text-[var(--foreground)]">
              Hi, I’m Neha, a Senior UI/UX Designer who turns messy enterprise, automotive, GovTech and B2B workflows into interfaces people actually want to use.
            </p>
            <p className="text-[1.05rem] sm:text-[1.0625rem] leading-[1.6] text-[var(--foreground)] font-normal">
              With 4+ years of experience, I’ve designed role-based dashboards for automotive giants like Honda and Mitsubishi FUSO, helped build a national digital services portal used by first-time digital users across India, and shaped B2B commerce experiences that handle bulk pricing, custom quotes, and multi-stage manufacturing tracking. I care less about how a screen looks in isolation and more about whether it holds up once real stakeholders, real data, and real edge cases show up. Based in Gurugram, currently exploring hybrid roles where I can keep doing exactly that.
            </p>
          </motion.div>

          {/* Stats Counters Grid */}
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-[1px] bg-[var(--border)] border border-[var(--border)] rounded-lg overflow-hidden mt-3 sm:mt-4"
          >
            <div className="bg-[var(--background)] p-2.5 sm:p-3.5 text-center">
              <Counter target={4} suffix="+" />
              <div className="text-[0.65rem] sm:text-xs uppercase tracking-[1px] sm:tracking-[1.5px] text-[var(--text-muted)] font-medium mt-0.5">Years exp</div>
            </div>
            <div className="bg-[var(--background)] p-2.5 sm:p-3.5 text-center">
              <Counter target={10} suffix="+" />
              <div className="text-[0.65rem] sm:text-xs uppercase tracking-[1px] sm:tracking-[1.5px] text-[var(--text-muted)] font-medium mt-0.5">Products</div>
            </div>
            <div className="bg-[var(--background)] p-2.5 sm:p-3.5 text-center">
              <Counter target={5} suffix="" />
              <div className="text-[0.65rem] sm:text-xs uppercase tracking-[1px] sm:tracking-[1.5px] text-[var(--text-muted)] font-medium mt-0.5">Domains</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-start w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[420px] mx-auto lg:pt-0"
        >
          <motion.div
            ref={avatarRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              perspective: 800,
            }}
            className="relative cursor-default aspect-square w-[280px] sm:w-[340px] lg:w-[380px] rounded-full overflow-hidden border-[5px] border-white bg-[#16140F] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.85),0_18px_36px_-8px_rgba(0,0,0,0.6),0_0_28px_rgba(255,255,255,0.18)] group"
          >
            <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
              <Image
                src="/neha-photo.avif"
                alt="Neha Sharma — Senior UI/UX Designer"
                width={1752}
                height={2336}
                style={{
                  transform: "scale(2.35)",
                  transformOrigin: "52.6% 52.2%",
                }}
                className="w-full h-full object-cover object-top block"
                priority
              />
            </div>
            {/* Subtle 3D inner depth shadow */}
            <div className="absolute inset-0 rounded-full shadow-[inset_0_4px_12px_rgba(0,0,0,0.4)] pointer-events-none" />
          </motion.div>
          <div className="text-center font-serif italic text-sm sm:text-base text-[var(--text-muted-dark)] mt-4">
            happiest when the flow finally clicks ☕
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const row1Tags = [
  { name: "Wireframing", type: "border" },
  { name: "User Flows", type: "border" },
  { name: "Information Architecture", type: "orange" },
  { name: "Journey Mapping", type: "border" },
  { name: "Design Systems", type: "border" },
  { name: "Interaction Design", type: "olive" },
  { name: "Prototyping", type: "border" },
  { name: "Usability Testing", type: "border" },
];

const row2Tags = [
  { name: "User Research", type: "border" },
  { name: "Design Thinking", type: "orange" },
  { name: "Competitive Analysis", type: "border" },
  { name: "UX Strategy", type: "border" },
  { name: "Accessibility Design", type: "olive" },
  { name: "Object-Oriented UX", type: "border" },
  { name: "Storyboarding", type: "border" },
];

const row3Tags = [
  { name: "Figma", type: "orange" },
  { name: "FigJam", type: "border" },
  { name: "Adobe XD", type: "border" },
  { name: "Miro", type: "border" },
  { name: "Figma Make", type: "olive" },
  { name: "Google Stitch", type: "border" },
  { name: "Claude Design", type: "border" },
  { name: "HTML & CSS", type: "border" },
];

export function Craft() {
  const getTagStyle = (type: string) => {
    switch (type) {
      case "orange":
        return "bg-[var(--color-primary)] text-[#F2EEE6] border border-[var(--color-primary)]";
      case "olive":
        return "bg-[var(--color-secondary)] text-[#16140F] border border-[var(--color-secondary)] font-medium";
      default:
        return "bg-transparent text-[var(--foreground)] border-[1.5px] border-[var(--border)]";
    }
  };

  const loopList = (arr: typeof row1Tags) => {
    return [...arr, ...arr, ...arr];
  };

  return (
    <section id="skills" className="bg-[var(--background)] py-20 sm:py-32 overflow-hidden z-10 relative">
      {/* Craft Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="flex items-baseline gap-4 sm:gap-6 mb-12 sm:mb-16 px-5 sm:px-8 md:px-12 max-w-[1300px] mx-auto"
      >
        <span className="text-sm uppercase tracking-[3px] text-[var(--color-secondary)] font-bold">04</span>
        <h2 className="font-serif font-normal text-[clamp(2.2rem,5vw,4rem)] text-[var(--foreground)]">
          The craft
        </h2>
      </motion.div>

      {/* Reversing tags marquees */}
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Row 1: Left */}
        <div className="overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex gap-3 sm:gap-4 w-max animate-[marqueeLeft_30s_linear_infinite]"
          >
            {loopList(row1Tags).map((tag, idx) => (
              <span key={idx} className={`px-5 py-2.5 sm:px-7 sm:py-3 rounded-full whitespace-nowrap text-sm sm:text-base transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] hover:border-[var(--foreground)] ${getTagStyle(tag.type)}`}>
                {tag.name}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Row 2: Right */}
        <div className="overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="flex gap-3 sm:gap-4 w-max animate-[marqueeRight_26s_linear_infinite]"
          >
            {loopList(row2Tags).map((tag, idx) => (
              <span key={idx} className={`px-5 py-2.5 sm:px-7 sm:py-3 rounded-full whitespace-nowrap text-sm sm:text-base transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] hover:border-[var(--foreground)] ${getTagStyle(tag.type)}`}>
                {tag.name}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Row 3: Left */}
        <div className="overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex gap-3 sm:gap-4 w-max animate-[marqueeLeft_24s_linear_infinite]"
          >
            {loopList(row3Tags).map((tag, idx) => (
              <span key={idx} className={`px-5 py-2.5 sm:px-7 sm:py-3 rounded-full whitespace-nowrap text-sm sm:text-base transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)] hover:border-[var(--foreground)] ${getTagStyle(tag.type)}`}>
                {tag.name}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
