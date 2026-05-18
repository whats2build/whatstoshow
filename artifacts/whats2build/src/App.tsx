import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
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

function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 md:px-6 h-24 flex items-center justify-between">
        <div className="flex items-center">
          <BrandLogo className="h-14 w-auto" />
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#tech" className="hover:text-primary transition-colors">Technologies</a>
          <a href="#workshop" className="hover:text-primary transition-colors">Our Approach</a>
          <Button variant="default" className="font-semibold" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Start a Project
          </Button>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border/50 px-4 py-4 flex flex-col gap-4 text-sm">
          <a href="#services" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-primary">Services</a>
          <a href="#tech" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-primary">Technologies</a>
          <a href="#workshop" onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-primary">Our Approach</a>
          <Button variant="default" className="w-full font-semibold" onClick={() => { setIsOpen(false); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Start a Project
          </Button>
        </div>
      )}
    </nav>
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
            <Button size="lg" className="h-14 px-8 text-base font-bold group" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Start Building
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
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
              <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur border border-border p-4 rounded text-sm font-mono flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                DEPLOYMENT_READY
              </div>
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
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground selection:bg-primary/30">
      <div className="noise-overlay"></div>
      <Navbar />
      <Hero />
      <Services />
      <TechStack />
      <Workshop />
      <Contact />
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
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
