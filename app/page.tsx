"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  // Navbar Scroll Logic
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP Animations
  useGSAP(() => {
    // Hero Text Reveal
    gsap.from(".line-reveal", { 
      y: 150, 
      stagger: 0.2, 
      duration: 1.2, 
      ease: "power4.out" 
    });

    // Background Transition for About Section
    gsap.to(".content-section", {
      scrollTrigger: {
        trigger: ".content-section",
        start: "top 50%",
        end: "top 10%",
        scrub: true,
      },
      backgroundColor: "#ffffff",
      color: "#000000",
    });
  }, { scope: container });

  return (
    <main ref={container} className="bg-black text-white selection:bg-red-600 overflow-x-hidden">
      
      {/* --- Navbar --- */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-6 ${
        isScrolled ? "bg-black/40 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="font-black text-2xl tracking-tighter">
            Y.A.M<span className="text-red-600">.</span>
          </span>
          <div className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-[0.2em]">
            <a href="#work" className="hover:text-red-600 transition-colors">Work</a>
            <a href="#about" className="hover:text-red-600 transition-colors">About</a>
            <a href="#services" className="hover:text-red-600 transition-colors">Services</a>
            <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
            <a href="/Youssef-alami-cv-updated.pdf" download className="ml-4 bg-red-600 text-white px-6 py-2 rounded-sm hover:bg-white hover:text-black transition-all duration-300 border border-red-600">
              CV
            </a>
          </div>
        </div>
      </nav>

      {/* --- Section 1: Hero (100% Height) --- */}
      <section className="h-screen flex flex-col justify-center px-10 md:px-24">
        <div className="overflow-hidden">
          <h1 className="line-reveal text-[9vw] font-black uppercase leading-[0.8] tracking-tighter">
            <span className=" italic">YOUSSEF</span> <br /> <span className="text-red-600 italic">EL ALAMI</span> <br /><span className="text-red-700 italic">EL MAROUNI</span>
          </h1>
        </div>
        <div className="mt-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <p className="text-stone-500 uppercase tracking-widest text-sm max-w-sm">
            Full Stack Developer
          </p>
          <div className="text-right">
            <p className="text-xs font-mono text-stone-600 uppercase tracking-widest">Based in Casablanca, MA</p>
            <div className="h-[1px] w-24 bg-red-600 mt-2 ml-auto"></div>
          </div>
        </div>
      </section>

      {/* --- Section 2: About (100% Height) --- */}
      <section id="about" className="content-section min-h-screen flex items-center py-32 px-10 md:px-24 transition-colors duration-1000">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.5em] text-red-600 mb-4 italic">The Expertise</h2>
            <p className="text-2xl font-medium leading-tight text-inherit">
              A graduate of EURELEC (2025), I build powerful web engines using Next.js, Laravel, and Django. 
              Specializing in enterprise WordPress headless solutions.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-20">
            <div>
              <span className="text-xs font-mono text-stone-400 block mb-2 uppercase">03/2025 — 08/2025</span>
              <h3 className="text-5xl font-black uppercase">EasyRun</h3>
              <p className="text-lg text-red-600 font-bold mb-4 italic">Full Stack Intern</p>
              <p className="text-stone-500 max-w-lg">Engineered complex API structures using Django REST and ReactJS. Managed PostgreSQL databases.</p>
            </div>
            <div>
              <span className="text-xs font-mono text-stone-400 block mb-2 uppercase">02/2024 — 07/2024</span>
              <h3 className="text-5xl font-black uppercase">Iva Print</h3>
              <p className="text-lg text-red-600 font-bold mb-4 italic">Web Developer Intern</p>
              <p className="text-stone-500 max-w-lg">Developed order management systems using PHP and MySQL. UI/UX focus with Tailwind CSS.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 3: Services (100% Height) --- */}
      <section id="services" className="h-screen flex flex-col justify-center py-32 px-10 md:px-24 bg-white text-black">
        <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-red-600 mb-20 italic">My Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="border-t-4 border-black pt-8">
            <span className="text-stone-400 font-mono text-sm uppercase tracking-widest">01. Dev</span>
            <h3 className="text-3xl font-black uppercase mt-4 mb-6 leading-none">Full Stack <br/> Development</h3>
            <p className="text-stone-600 text-sm uppercase font-bold tracking-tighter">Next.js / React / Vue.js / Node.js</p>
          </div>
          <div className="border-t-4 border-red-600 pt-8">
            <span className="text-red-600 font-mono text-sm uppercase tracking-widest">02. API</span>
            <h3 className="text-3xl font-black uppercase mt-4 mb-6 leading-none">Backend <br/> Architecture</h3>
            <p className="text-stone-600 text-sm uppercase font-bold tracking-tighter">Django / Laravel / Express.js / MongoDB / PostgreSQL</p>
          </div>
          <div className="border-t-4 border-black pt-8">
            <span className="text-stone-400 font-mono text-sm uppercase tracking-widest">03. CMS</span>
            <h3 className="text-3xl font-black uppercase mt-4 mb-6 leading-none">Headless <br/> WordPress</h3>
            <p className="text-stone-600 text-sm uppercase font-bold tracking-tighter">CMS Design / SEO / Performance</p>
          </div>
        </div>
      </section>

      {/* --- Section 4: Work (100% Height) --- */}
      <section id="work" className="min-h-screen py-32 px-10 md:px-24 bg-black text-white">
        <h2 className="text-xs font-bold uppercase tracking-[0.5em] text-red-600 mb-20 italic">Selected Work</h2>
        <div className="space-y-32">
          <div className="group border-b border-white/10 pb-10">
            <h3 className="text-6xl md:text-8xl font-black uppercase group-hover:text-red-600 transition-colors">EasyRun Site</h3>
            <p className="text-stone-500 font-mono mt-4">OFFICIAL CORPORATE WEB — 2025</p>
            <span className="text-red-600 font-bold"> <a href="https://www.easyrun.ma" target="_blank" rel="noopener noreferrer">View Project </a></span>
          </div>
          <div className="group border-b border-white/10 pb-10">
            <h3 className="text-6xl md:text-8xl font-black uppercase group-hover:text-red-600 transition-colors">School System</h3>
            <p className="text-stone-500 font-mono mt-4">MANAGEMENT PLATFORM — 2024</p>
            <span className="text-red-600 font-bold"> <a href="https://sms-alpha-dun.vercel.app/" target="_blank" rel="noopener noreferrer">View Project</a></span>
          </div>
          <div className="group border-b border-white/10 pb-10">
            <h3 className="text-6xl md:text-8xl font-black uppercase group-hover:text-red-600 transition-colors">Travel Agency</h3>
            <p className="text-stone-500 font-mono mt-4">FRAMER MOTION LANDING PAGE — 2024</p>
            <span className="text-red-600 font-bold"> <a href="https://go-travel-rho.vercel.app" target="_blank" rel="noopener noreferrer">View Project</a></span>
          </div>
        </div>
      </section>

      {/* --- Section 5: Contact (100% Height) --- */}
      <footer id="contact" className="h-screen flex flex-col justify-center px-10 md:px-24 text-center">
        <h2 className="text-[10vw] font-black uppercase tracking-tighter leading-none mb-10">
          LET'S <span className="text-red-600 italic">TALK.</span>
        </h2>
        <a href="mailto:youssefalami664@gmail.com" className="text-2xl md:text-5xl font-bold border-b-4 border-red-600 pb-4 hover:bg-red-600 hover:text-black transition-all">
          youssefalami664@gmail.com
        </a>
        <div className="mt-20 flex flex-col items-center">
          <p className="text-stone-600 uppercase font-mono tracking-[0.5em] text-xs">© 2025 Youssef Alami Merrouni</p>
          <div className="w-px h-20 bg-red-600 mt-6 animate-bounce"></div>
        </div>
        <section>
          my links:
          <div className="mt-4 flex justify-center gap-6">
            <a href="https://github.com/youssefelalamielmarouni" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:text-red-400">GitHub</a>
            <a href="https://www.linkedin.com/in/youssef-el-alami-el-marouni-327224301/" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:text-red-400">LinkedIn</a>
            <a href="https://x.com/youssefalami664" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:text-red-400">x</a>
            <a href="https://www.instagram.com/you_ssefelalami/" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:text-red-400">Instagram</a>
            <a href="https://wa.me/212669429574" target="_blank" rel="noopener noreferrer" className="text-red-600 font-bold hover:text-red-400">WhatsApp</a>
          </div>

        </section>
      </footer>
    </main>
  );
}