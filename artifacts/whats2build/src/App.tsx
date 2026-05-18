import React from "react";
import { Switch, Route, Router as WouterRouter, Link, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Globe,
  Database,
  ArrowRight,
  Terminal,
  Cpu,
  Layers,
  Wrench,
  CheckCircle2,
  Mail,
  Menu,
  X,
  Cloud
} from "lucide-react";
import {
  SiReact,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiGo,
  SiDocker,
  SiPostgresql,
  SiRust,
  SiTailwindcss,
  SiSwift,
  SiGraphql,
  SiSalesforce
} from "react-icons/si";

import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Button } from "@/components/ui/button";

import heroBg from "./assets/hero-bg.png";
import featureImg from "./assets/feature.png";

const queryClient = new QueryClient();

function BrandLogo({ className = "" }: { className?: string }) {
  const cyan = "hsl(185,100%,45%)";
  return (
    <svg
      viewBox="0 0 235 58"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Whats2Build Solutions"
    >
      {/* Hexagon background glow */}
      <polygon
        points="29,3 51.5,16 51.5,42 29,55 6.5,42 6.5,16"
        fill={cyan}
        fillOpacity="0.10"
        stroke={cyan}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Accent inner line */}
      <polygon
        points="29,10 44,18.5 44,36.5 29,45 14,36.5 14,18.5"
        fill="none"
        stroke={cyan}
        strokeWidth="0.6"
        strokeOpacity="0.4"
        strokeLinejoin="round"
      />
      {/* W letter */}
      <text
        x="29"
        y="37"
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={cyan}
        fontFamily="Outfit, sans-serif"
      >W</text>

      {/* Brand name: Whats 2 Build */}
      <text
        y="33"
        fontFamily="Outfit, sans-serif"
        fontSize="24"
        fontWeight="800"
        letterSpacing="-0.3"
      >
        <tspan x="64" fill="white">Whats</tspan>
        <tspan fill={cyan} fontSize="26" fontWeight="900">2</tspan>
        <tspan fill="white">Build</tspan>
      </text>

      {/* Subtitle */}
      <text
        x="65"
        y="49"
        fontSize="7.5"
        fontWeight="500"
        fill={cyan}
        fillOpacity="0.65"
        fontFamily="'Space Mono', monospace"
        letterSpacing="4.5"
      >SOLUTIONS</text>
    </svg>
  );
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Projects", href: "/projects" },
  { label: "Feedback", href: "/feedback" },
];

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 md:px-6 h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <BrandLogo className="h-14 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${location === link.href ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact">
            <Button variant="default" className="font-semibold">Contact Us</Button>
          </Link>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border/50 px-4 py-4 flex flex-col gap-4 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`transition-colors ${location === link.href ? "text-primary font-semibold" : "text-muted-foreground hover:text-primary"}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            <Button variant="default" className="w-full font-semibold">Contact Us</Button>
          </Link>
        </div>
      )}
    </nav>
  );
}

function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay"></div>
      <Navbar />
      <main className="pt-24">{children}</main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="Architecture" className="w-full h-full object-cover opacity-20 object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl"
        >
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-tight">
            You conceive it. <br/>
            <span className="gradient-primary-text">We engineer it.</span>
          </motion.h1>
          
          <motion.p variants={fadeIn} className="text-lg md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            From robust web applications to native mobile experiences and scalable backends. We are the elite engineering partners for companies that demand serious software.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button size="lg" className="h-14 px-8 text-base font-bold group">
                Start Building
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base border-border/50 hover:bg-white/5" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
              View Services
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: <Globe className="h-8 w-8 mb-4 text-primary" />,
    title: "Web Development",
    desc: "High-performance, accessible, and interactive web applications built on modern frameworks."
  },
  {
    icon: <Smartphone className="h-8 w-8 mb-4 text-primary" />,
    title: "Mobile Apps",
    desc: "Native and cross-platform mobile experiences that feel fluid, fast, and intuitive."
  },
  {
    icon: <Database className="h-8 w-8 mb-4 text-primary" />,
    title: "Backend & Systems",
    desc: "Scalable APIs, database architecture, and microservices built to handle massive throughput."
  },
  {
    icon: <Wrench className="h-8 w-8 mb-4 text-primary" />,
    title: "Maintenance & DevOps",
    desc: "Continuous integration, cloud infrastructure management, and 24/7 system reliability."
  }
];

function Services() {
  return (
    <section id="services" className="py-24 relative border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn} className="mb-16 md:mb-24">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Competencies</h2>
            <p className="text-muted-foreground text-lg max-w-2xl">We don't limit ourselves to a single medium. If it runs on silicon, we know how to build it.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((srv, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-background border border-border/50 p-8 rounded-lg hover:border-primary/50 transition-colors group">
                <div className="group-hover:-translate-y-1 transition-transform duration-300">
                  {srv.icon}
                  <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{srv.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const techStack = [
  { icon: SiReact, name: "React" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiPython, name: "Python" },
  { icon: SiGo, name: "Go" },
  { icon: SiRust, name: "Rust" },
  { icon: SiSwift, name: "Swift" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiDocker, name: "Docker" },
  { icon: Cloud, name: "AWS" },
  { icon: SiTailwindcss, name: "Tailwind" },
  { icon: SiGraphql, name: "GraphQL" },
  { icon: SiSalesforce, name: "Salesforce" }
];

function TechStack() {
  return (
    <section id="tech" className="py-24 border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div variants={fadeIn} className="inline-flex items-center justify-center p-2 bg-primary/10 rounded-full mb-6 text-primary">
            <Code2 className="h-5 w-5" />
          </motion.div>
          <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-bold mb-6">Language Agnostic.<br />Problem Focused.</motion.h2>
          <motion.p variants={fadeIn} className="text-muted-foreground text-lg">
            We select the right tool for the job. Our engineers are polyglots, comfortable navigating deep across the stack to deliver optimal performance and maintainability.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-8"
        >
          {techStack.map((Tech, i) => (
            <motion.div 
              key={i} 
              variants={fadeIn}
              className="flex flex-col items-center justify-center p-6 bg-card border border-border/50 rounded-lg hover:bg-card/80 hover:border-primary/30 transition-all cursor-default"
            >
              <Tech.icon className="h-10 w-10 mb-3 text-muted-foreground hover:text-foreground transition-colors" />
              <span className="text-sm font-mono text-muted-foreground">{Tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Workshop() {
  return (
    <section id="workshop" className="py-24 border-t border-border/50 bg-card/30 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-blue-500/50 rounded-lg blur-xl opacity-20"></div>
              <img 
                src={featureImg} 
                alt="Modern Engineering Workspace" 
                className="relative rounded-lg border border-border/50 shadow-2xl object-cover w-full aspect-[4/3]"
              />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-bold mb-6">The Workshop Approach</motion.h2>
            <motion.p variants={fadeIn} className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We operate like a high-end fabrication shop. No bloated management layers, no endless meetings. Just direct access to senior engineers who take immense pride in their craft.
            </motion.p>
            
            <div className="space-y-6">
              {[
                "Direct developer communication — no telephone game.",
                "Agile iteration with weekly deployable milestones.",
                "Rigorous testing and code review standards.",
                "Full IP handover and transparent documentation."
              ].map((item, i) => (
                <motion.div key={i} variants={fadeIn} className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-foreground/90">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 border-t border-border/50 relative">
      <div className="absolute inset-0 bg-primary/5"></div>
      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-2xl mx-auto"
        >
          <motion.div variants={fadeIn} className="mb-8 flex justify-center">
            <Cpu className="h-12 w-12 text-primary" />
          </motion.div>
          <motion.h2 variants={fadeIn} className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Ready to compile?</motion.h2>
          <motion.p variants={fadeIn} className="text-xl text-muted-foreground mb-10">
            Bring your specs, your messy ideas, or your scaling problems. We're ready to engineer the solution.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-base font-bold font-mono">
              <Mail className="mr-2 h-5 w-5" />
              hello@whats2build.com
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-base font-mono bg-background/50 backdrop-blur">
              Schedule Architecture Review
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background py-12">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center">
          <BrandLogo className="h-12 w-auto" />
        </div>
        <p className="text-sm font-mono text-muted-foreground">
          © {new Date().getFullYear()} Whats2Build Engineering. All systems nominal.
        </p>
        <div className="flex gap-4 font-mono text-sm">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/whats2-build-86a4513b7" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <PageLayout>
      <Hero />
      <Services />
      <TechStack />
      <Workshop />
      <Contact />
    </PageLayout>
  );
}

function ContactPage() {
  const [form, setForm] = React.useState({ name: "", email: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-3xl">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeIn} className="mb-12">
              <div className="inline-flex items-center gap-2 text-primary text-sm font-mono mb-4 border border-primary/30 bg-primary/10 px-3 py-1 rounded-full">
                <Mail className="h-4 w-4" />
                Get in Touch
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">Contact Us</h1>
              <p className="text-muted-foreground text-lg">Bring your idea, challenge, or existing problem. We'll respond within one business day.</p>
            </motion.div>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 border border-primary/30 rounded-xl bg-primary/5">
                <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-3">Message Received</h2>
                <p className="text-muted-foreground text-lg">We'll be in touch shortly. Stay tuned.</p>
              </motion.div>
            ) : (
              <motion.form variants={fadeIn} onSubmit={handleSubmit} className="space-y-6 bg-card border border-border/50 rounded-xl p-8 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted-foreground">Full Name *</label>
                    <input required className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="Jane Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted-foreground">Email Address *</label>
                    <input required type="email" className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="jane@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted-foreground">Company / Organisation</label>
                    <input className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="Acme Corp" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted-foreground">Service of Interest</label>
                    <select className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors text-muted-foreground" value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
                      <option value="">Select a service…</option>
                      <option>Web Development</option>
                      <option>Mobile Apps</option>
                      <option>Backend & Systems</option>
                      <option>Maintenance & DevOps</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted-foreground">Project Details *</label>
                  <textarea required rows={6} className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Describe your project, goals, timeline, and any existing technical constraints…" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
                </div>
                <Button type="submit" size="lg" className="w-full font-bold text-base h-14">
                  Send Message <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.form>
            )}

            <motion.div variants={fadeIn} className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-border/50 rounded-xl p-6 bg-card flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <p className="text-muted-foreground text-sm">hello@whats2build.com</p>
                </div>
              </div>
              <div className="border border-border/50 rounded-xl p-6 bg-card flex items-start gap-4">
                <Layers className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-semibold mb-1">LinkedIn</p>
                  <a href="https://www.linkedin.com/in/whats2-build-86a4513b7" target="_blank" rel="noreferrer" className="text-primary text-sm hover:underline">Whats2Build Solutions</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

function FeedbackPage() {
  const [form, setForm] = React.useState({ name: "", email: "", rating: "", feedback: "" });
  const [submitted, setSubmitted] = React.useState(false);
  const ratings = ["⭐ Poor", "⭐⭐ Fair", "⭐⭐⭐ Good", "⭐⭐⭐⭐ Great", "⭐⭐⭐⭐⭐ Excellent"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-2xl">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeIn} className="mb-12 text-center">
              <div className="inline-flex items-center gap-2 text-primary text-sm font-mono mb-4 border border-primary/30 bg-primary/10 px-3 py-1 rounded-full">
                <Wrench className="h-4 w-4" />
                Share Your Experience
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">Feedback</h1>
              <p className="text-muted-foreground text-lg">Your honest feedback helps us build better software and deliver a better experience.</p>
            </motion.div>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 border border-primary/30 rounded-xl bg-primary/5">
                <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-6" />
                <h2 className="text-3xl font-bold mb-3">Thank You!</h2>
                <p className="text-muted-foreground text-lg">Your feedback means a lot to us. We'll use it to keep improving.</p>
              </motion.div>
            ) : (
              <motion.form variants={fadeIn} onSubmit={handleSubmit} className="space-y-6 bg-card border border-border/50 rounded-xl p-8 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted-foreground">Your Name</label>
                    <input className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="Jane Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                    <input type="email" className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="jane@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted-foreground">Overall Rating *</label>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {ratings.map((r, i) => (
                      <button key={i} type="button" onClick={() => setForm(f => ({ ...f, rating: r }))} className={`px-3 py-2 rounded-lg text-sm border transition-all ${form.rating === r ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                        {r.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted-foreground">Your Feedback *</label>
                  <textarea required rows={6} className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" placeholder="Tell us what went well, what could be improved, and anything else on your mind…" value={form.feedback} onChange={e => setForm(f => ({ ...f, feedback: e.target.value }))} />
                </div>
                <Button type="submit" size="lg" className="w-full font-bold text-base h-14">
                  Submit Feedback <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.form>
            )}
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

const successStories = [
  {
    company: "FinTech Startup",
    industry: "Finance",
    result: "Reduced transaction processing time by 70% through a custom-built microservices backend replacing a legacy monolith.",
    tech: ["Go", "PostgreSQL", "Docker", "AWS"],
    metric: "70% faster"
  },
  {
    company: "HealthCare Platform",
    industry: "Healthcare",
    result: "Delivered a HIPAA-compliant mobile app for patient data management with real-time sync across iOS and Android.",
    tech: ["React Native", "Node.js", "GraphQL"],
    metric: "40k+ users"
  },
  {
    company: "E-Commerce Brand",
    industry: "Retail",
    result: "Rebuilt their storefront and checkout flow from scratch, achieving a 3x improvement in page load speed and a 28% increase in conversion.",
    tech: ["React", "TypeScript", "Tailwind"],
    metric: "3× faster"
  },
  {
    company: "SaaS Analytics Tool",
    industry: "B2B SaaS",
    result: "Architected a scalable data pipeline processing over 5 million events per day with sub-second dashboard query times.",
    tech: ["Python", "PostgreSQL", "Redis"],
    metric: "5M events/day"
  },
  {
    company: "Logistics Company",
    industry: "Logistics",
    result: "Built a real-time fleet tracking dashboard and driver app that reduced dispatch errors by 60%.",
    tech: ["React", "Swift", "Node.js"],
    metric: "60% fewer errors"
  },
  {
    company: "EdTech Platform",
    industry: "Education",
    result: "Developed an adaptive learning platform with AI-driven content recommendations, scaling to 10k concurrent learners.",
    tech: ["React", "Python", "Rust"],
    metric: "10k concurrent users"
  }
];

function SuccessStoriesPage() {
  return (
    <PageLayout>
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeIn} className="mb-16 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 text-primary text-sm font-mono mb-4 border border-primary/30 bg-primary/10 px-3 py-1 rounded-full">
                <CheckCircle2 className="h-4 w-4" />
                Proven Impact
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">Success Stories</h1>
              <p className="text-muted-foreground text-lg">Real outcomes for real businesses. Here's a look at what we've helped build and the results we've delivered.</p>
            </motion.div>

            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {successStories.map((story, i) => (
                <motion.div key={i} variants={fadeIn} className="bg-card border border-border/50 rounded-xl p-8 flex flex-col gap-4 hover:border-primary/40 transition-colors group">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-lg">{story.company}</p>
                      <p className="text-primary text-sm font-mono">{story.industry}</p>
                    </div>
                    <span className="text-2xl font-extrabold text-primary shrink-0">{story.metric}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{story.result}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {story.tech.map(t => (
                      <span key={t} className="text-xs font-mono bg-background border border-border px-2 py-1 rounded">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeIn} className="mt-20 text-center border-t border-border/50 pt-16">
              <h2 className="text-3xl font-bold mb-4">Ready to write your own success story?</h2>
              <p className="text-muted-foreground mb-8">Join the companies that chose engineering excellence.</p>
              <Link href="/contact">
                <Button size="lg" className="h-14 px-10 font-bold text-base">
                  Start a Project <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

const projects = [
  {
    title: "FleetTrack Pro",
    category: "Mobile + Web",
    desc: "A real-time fleet management dashboard with driver mobile app, GPS tracking, and automated dispatch routing.",
    stack: ["React", "Swift", "Node.js", "PostgreSQL"],
    status: "Live"
  },
  {
    title: "MediSync",
    category: "Healthcare Platform",
    desc: "HIPAA-compliant patient data platform with real-time sync, appointment scheduling, and secure messaging.",
    stack: ["React Native", "GraphQL", "Node.js"],
    status: "Live"
  },
  {
    title: "LiquidLedger",
    category: "FinTech",
    desc: "High-throughput financial transaction engine processing millions of events per day with sub-millisecond latency.",
    stack: ["Go", "PostgreSQL", "Redis", "Docker"],
    status: "Live"
  },
  {
    title: "LearnLoop",
    category: "EdTech",
    desc: "Adaptive learning platform with AI-driven curriculum recommendations, supporting 10k concurrent learners.",
    stack: ["React", "Python", "Rust", "AWS"],
    status: "Live"
  },
  {
    title: "CartFlow",
    category: "E-Commerce",
    desc: "Headless storefront and checkout system with Salesforce CRM integration and real-time inventory sync.",
    stack: ["React", "TypeScript", "Salesforce", "Node.js"],
    status: "Live"
  },
  {
    title: "DataPulse",
    category: "SaaS Analytics",
    desc: "Event-driven analytics pipeline with a real-time dashboard visualising 5M+ data points daily.",
    stack: ["Python", "PostgreSQL", "React", "Redis"],
    status: "Live"
  }
];

function ProjectsPage() {
  return (
    <PageLayout>
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeIn} className="mb-16 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 text-primary text-sm font-mono mb-4 border border-primary/30 bg-primary/10 px-3 py-1 rounded-full">
                <Layers className="h-4 w-4" />
                Our Portfolio
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">Projects</h1>
              <p className="text-muted-foreground text-lg">A selection of products we've engineered from concept to production. Each one built with precision and purpose.</p>
            </motion.div>

            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <motion.div key={i} variants={fadeIn} className="bg-card border border-border/50 rounded-xl p-8 flex flex-col gap-4 hover:border-primary/40 transition-colors group">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-xl">{project.title}</p>
                      <p className="text-primary text-sm font-mono mt-1">{project.category}</p>
                    </div>
                    <span className="text-xs font-mono bg-primary/10 text-primary border border-primary/30 px-2 py-1 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block animate-pulse"></span>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.stack.map(t => (
                      <span key={t} className="text-xs font-mono bg-background border border-border px-2 py-1 rounded">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeIn} className="mt-20 text-center border-t border-border/50 pt-16">
              <h2 className="text-3xl font-bold mb-4">Have a project in mind?</h2>
              <p className="text-muted-foreground mb-8">Let's engineer it together.</p>
              <Link href="/contact">
                <Button size="lg" className="h-14 px-10 font-bold text-base">
                  Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/feedback" component={FeedbackPage} />
      <Route path="/success-stories" component={SuccessStoriesPage} />
      <Route path="/projects" component={ProjectsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
