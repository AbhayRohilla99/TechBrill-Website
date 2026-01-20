"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  MonitorPlay,
  GraduationCap,
  RefreshCcw,
  Accessibility,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  BookOpen,
  Briefcase,
  FileText,
  HeartPulse,
  Factory,
  Globe,
  ShieldCheck,
  Search,
  ClipboardList,
  Wand2,
  BadgeCheck,
  Rocket,
  Clock,
  Headphones,
  CheckCircle2,
  Shield,
} from "lucide-react";

import AnimatedSection from "@/components/animated-section";
import { Button } from "@/components/ui/button";

/* ----------------------- Utils ----------------------- */
function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = () => setReduced(media.matches);
    handler();
    media.addEventListener?.("change", handler);
    return () => media.removeEventListener?.("change", handler);
  }, []);
  return reduced;
}

/* ----------------------- Data ----------------------- */

const hero = {
  title: "Digital Content Solutions",
  subtitle: "Transforming Learning, Training, and Publishing Experiences",
  image: "/images/Digitals.jpg",

  // ✅ Tailwind classes (use in JSX)
  overlayClass:
    "absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70",

  titleClass:
    "text-4xl md:text-6xl font-bold text-white drop-shadow",

  subtitleClass:
    "mt-4 text-lg md:text-xl text-white/90 max-w-3xl mx-auto",

  // optional: if you want hero image position tweak
  imageClass: "object-cover object-center md:object-[50%_35%]",
};


type Service = {
  id: string;
  title: string;
  shortTitle: string;
  paragraph: string;
  short: string;
  icon: React.ElementType;
  image: string;
  points: string[];
};

const services: Service[] = [
  {
    id: "lms",
    title: "Learning Management System (LMS) Solutions",
    shortTitle: "LMS Solutions",
    icon: MonitorPlay,
    image: "/images/LMS.jpg",
    paragraph:
      "We design and implement scalable Learning Management System solutions that enable organizations to deliver, manage, and track digital learning programs efficiently, with strong analytics, seamless integrations, and flexible deployment options.",
    short:
      "Scalable LMS platforms to manage, deliver, and track digital learning efficiently.",
    points: [
      "LMS Setup – Platform configuration, customization, and deployment",
      "User Management – Role-based access and learner administration",
      "Learning Analytics – Progress tracking and performance insights",
      "Standards Ready – SCORM and xAPI compliance",
      "Ongoing Support – Maintenance, upgrades, and optimization",
    ],
  },
  {
    id: "elearning",
    title: "eLearning & Corporate Training Solutions",
    shortTitle: "eLearning & Corporate Training",
    icon: GraduationCap,
    image: "/images/E-learning.jpg",
    paragraph:
      "We develop engaging eLearning and corporate training solutions that support onboarding, compliance, and skill development through interactive content, flexible delivery models, and measurable learning outcomes aligned with business objectives.",
    short:
      "Engaging training solutions for onboarding, compliance, and skill development.",
    points: [
      "Self-Paced Learning – Anytime, anywhere digital training",
      "Instructor-Led Training – Virtual and classroom learning support",
      "Interactive Content – Videos, quizzes, and simulations",
      "Custom Branding – Branded and localized learning assets",
      "Performance Tracking – Learner progress and assessment reports",
    ],
  },
  {
    id: "conversion",
    title: "Content Conversion & Digitization",
    shortTitle: "Content Conversion & Digitization",
    icon: RefreshCcw,
    image: "/images/Content.jpg",
    paragraph:
      "We convert legacy and print content into structured, digital-ready formats that ensure consistency, accuracy, and compatibility across learning platforms, publishing systems, devices, and distribution channels.",
    short: "Transforming legacy content into structured, digital-ready formats.",
    points: [
      "Source Conversion – PDF, Word, and InDesign transformation",
      "Digital Formats – XML, HTML, ePub, and SCORM outputs",
      "Content Structuring – Metadata tagging and logical hierarchy",
      "Multi-Device Ready – Optimized for web and mobile",
      "Quality Assurance – Validation and accuracy checks",
    ],
  },
  {
    id: "accessibility",
    title: "Content Accessibility & Compliance",
    shortTitle: "Accessibility & Compliance",
    icon: Accessibility,
    image: "/images/Accessibility.jpg",
    paragraph:
      "We ensure digital content meets global accessibility and compliance standards, enabling inclusive learning experiences while supporting regulatory requirements and usability for users with diverse abilities.",
    short: "WCAG-compliant content ensuring inclusive learning experiences.",
    points: [
      "WCAG Compliance – Global accessibility standards alignment",
      "Inclusive Design – Screen reader and keyboard accessibility",
      "Accessible Formats – Documents and eLearning accessibility",
      "Accessibility Testing – Manual and automated audits",
      "Compliance Reports – Documentation and remediation support",
    ],
  },
];

type Review = {
  name: string;
  role?: string;
  company?: string;
  rating: number;
  text: string;
};

export default function DigitalContentSolutionsPage() {
  const prefersReducedMotion = usePrefersReducedMotion();

  /* ---------------- Industries (slider) ---------------- */
  const industries = useMemo(
    () => [
      {
        title: "Education & K-12",
        desc: "Digital learning content, assessments, and LMS support for schools.",
        icon: BookOpen,
      },
      {
        title: "Higher Education",
        desc: "Courseware, blended learning, and scalable content solutions for universities.",
        icon: GraduationCap,
      },
      {
        title: "Corporate Training",
        desc: "Onboarding, compliance, and skills training with measurable outcomes.",
        icon: Briefcase,
      },
      {
        title: "Publishing",
        desc: "XML/HTML/ePub conversion, structured content, and multi-channel delivery.",
        icon: FileText,
      },
      {
        title: "Healthcare Training",
        desc: "Accessible, compliant training content for clinical and non-clinical teams.",
        icon: HeartPulse,
      },
      {
        title: "Manufacturing",
        desc: "Safety training, SOPs, and performance support for frontline teams.",
        icon: Factory,
      },
      {
        title: "Government & Public Sector",
        desc: "Compliance-ready learning and accessible digital documents.",
        icon: ShieldCheck,
      },
      {
        title: "Global Enterprises",
        desc: "Localized, multi-format content for distributed teams and regions.",
        icon: Globe,
      },
    ],
    []
  );

  const [indPerView, setIndPerView] = useState(3);
  const [indPage, setIndPage] = useState(0);
  const [indPaused, setIndPaused] = useState(false);
  const indAutoRef = useRef<number | null>(null);

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 640) return 1;
      if (w < 1024) return 2;
      return 3;
    };
    const apply = () => setIndPerView(compute());
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const indMaxPage = Math.max(0, industries.length - indPerView);
  const indGoTo = (p: number) =>
    setIndPage(Math.max(0, Math.min(p, indMaxPage)));
  const indNext = () => indGoTo(indPage >= indMaxPage ? 0 : indPage + 1);
  const indPrev = () => indGoTo(indPage <= 0 ? indMaxPage : indPage - 1);

  useEffect(() => {
    if (indPaused || prefersReducedMotion) return;
    indAutoRef.current = window.setInterval(() => {
      setIndPage((p) => (p >= indMaxPage ? 0 : p + 1));
    }, 3500);
    return () => {
      if (indAutoRef.current) window.clearInterval(indAutoRef.current);
      indAutoRef.current = null;
    };
  }, [indPaused, prefersReducedMotion, indMaxPage]);

  const indTranslatePercent = (indPage * 100) / indPerView;

  /* ---------------- Process ---------------- */
  const processSteps = useMemo(
    () => [
      {
        title: "Content Discovery & Assessment",
        desc: "We analyze objectives, audience, existing content, platforms, and compliance requirements to define scope and success criteria.",
        icon: Search,
        step: "01",
      },
      {
        title: "Strategy & Content Planning",
        desc: "We create a content strategy, learning approach, format selection, timelines, and delivery roadmap aligned with your goals.",
        icon: ClipboardList,
        step: "02",
      },
      {
        title: "Content Development & Conversion",
        desc: "We develop, convert, and structure content using industry standards, ensuring accuracy, consistency, and digital readiness.",
        icon: Wand2,
        step: "03",
      },
      {
        title: "Quality, Accessibility & Validation",
        desc: "We conduct thorough QA, accessibility testing, and platform validation to meet WCAG, technical, and functional requirements.",
        icon: BadgeCheck,
        step: "04",
      },
      {
        title: "Deployment & Continuous Support",
        desc: "We deploy content to target platforms, integrate systems, and provide ongoing support, updates, and optimization.",
        icon: Rocket,
        step: "05",
      },
    ],
    []
  );

  /* ---------------- Assurance ---------------- */
  const assurance = useMemo(
    () => [
      {
        title: "On-time Delivery",
        desc: "Clear timelines, milestone tracking, and predictable releases—without compromising quality.",
        icon: Clock,
      },
      {
        title: "Always-on Support",
        desc: "Responsive communication, smooth handoffs, and reliable post-delivery support when you need it.",
        icon: Headphones,
      },
      {
        title: "Quality & Accuracy",
        desc: "Rigorous QA checks, validations, and consistency reviews to maintain high standards.",
        icon: CheckCircle2,
      },
      {
        title: "Compliance & Accessibility",
        desc: "Standards-aligned outputs including WCAG accessibility and platform readiness.",
        icon: Shield,
      },
    ],
    []
  );

  /* ---------------- Reviews (slider) ---------------- */
  const reviews: Review[] = useMemo(
    () => [
      {
        name: "Aarav Sharma",
        role: "Marketing Lead",
        company: "Nimbus Studio",
        rating: 5,
        text:
          "Our content pipeline became faster and more consistent. The tone, structure, and delivery were spot-on.",
      },
      {
        name: "Sanya Verma",
        role: "Founder",
        company: "BrightCart",
        rating: 5,
        text:
          "Premium writing with quick revisions. Landing pages and product copy improved conversions without sounding salesy.",
      },
      {
        name: "Rohit Mehta",
        role: "Product Manager",
        company: "FinEdge",
        rating: 4,
        text:
          "Clean, structured content. Product clarity improved and support queries reduced significantly after rollout.",
      },
      {
        name: "Neha Kapoor",
        role: "Operations",
        company: "CarePlus",
        rating: 5,
        text:
          "Reliable output at scale with excellent communication. Great process, strong QA, and timely delivery.",
      },
      {
        name: "Kabir Singh",
        role: "Growth",
        company: "LaunchLab",
        rating: 4,
        text:
          "Strong alignment between design and copy. The content feels modern and consistent across all channels.",
      },
    ],
    []
  );

  const [revPerView, setRevPerView] = useState(3);
  const [revPage, setRevPage] = useState(0);
  const [revPaused, setRevPaused] = useState(false);
  const revAutoRef = useRef<number | null>(null);

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 640) return 1;
      if (w < 1024) return 2;
      return 3;
    };
    const apply = () => setRevPerView(compute());
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const revMaxPage = Math.max(0, reviews.length - revPerView);
  const revGoTo = (p: number) =>
    setRevPage(Math.max(0, Math.min(p, revMaxPage)));
  const revNext = () => revGoTo(revPage >= revMaxPage ? 0 : revPage + 1);
  const revPrev = () => revGoTo(revPage <= 0 ? revMaxPage : revPage - 1);

  useEffect(() => {
    if (revPaused || prefersReducedMotion) return;
    revAutoRef.current = window.setInterval(() => {
      setRevPage((p) => (p >= revMaxPage ? 0 : p + 1));
    }, 4200);
    return () => {
      if (revAutoRef.current) window.clearInterval(revAutoRef.current);
      revAutoRef.current = null;
    };
  }, [revPaused, prefersReducedMotion, revMaxPage]);

  const revTranslatePercent = (revPage * 100) / revPerView;

  /* ---------------- CTA form state ---------------- */
  const [ctaForm, setCtaForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    subscribe: false,
  });

  const onCtaChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCtaForm((p) => ({ ...p, [name]: value }));
  };

  const onCtaCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCtaForm((p) => ({ ...p, subscribe: e.target.checked }));
  };

  const onCtaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with your API call
    // console.log("CTA Submit:", ctaForm);
    alert("Submitted! (Hook this to your backend/API)");
  };

  return (
    <div className="bg-background text-foreground">
      {/* ---------------- HERO ---------------- */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={hero.image}
            alt={hero.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 container py-20 md:py-28 text-center">
          <AnimatedSection animation="fade" delay={0.05}>
            <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow">
              {hero.title}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex justify-center gap-3">
              <Button asChild>
                <Link href="/contact#contact-form">Consult with us</Link>
              </Button>
              <Button variant="secondary" onClick={() => scrollToId("core")}>
                Explore Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ---------------- CORE OFFERINGS ---------------- */}
      <section id="core" className="container py-16">
        <AnimatedSection animation="fade" delay={0.05}>
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Core Offerings
            </h2>
            <p className="mt-3 text-muted-foreground max-w-3xl mx-auto">
              Comprehensive Content Solutions for Your Business
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <AnimatedSection
                key={s.id}
                animation="fade"
                delay={0.08 + i * 0.05}
              >
                <button
                  onClick={() => scrollToId(s.id)}
                  className="
                    group relative w-full text-left
                    rounded-2xl border border-border bg-card
                    p-6 sm:p-7
                    transition-all duration-300
                    hover:-translate-y-1 hover:shadow-lg
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
                    dark:focus-visible:ring-offset-background
                  "
                >
                  <span
                    className="
                      pointer-events-none absolute inset-0 rounded-2xl opacity-0
                      bg-gradient-to-br from-primary/10 via-transparent to-transparent
                      transition-opacity duration-300
                      group-hover:opacity-100
                    "
                  />
                  <div className="relative">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-[1.03]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {s.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.short}
                    </p>
                  </div>
                </button>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* ---------------- SERVICE DETAILS ---------------- */}
      <section className="container pb-6">
        {services.map((s, index) => {
          const Icon = s.icon;
          const isEven = index % 2 === 0;

          return (
            <AnimatedSection key={s.id} animation="fade" delay={0.05}>
              <div
                id={s.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
              >
                <div
                  className={`relative overflow-hidden rounded-2xl shadow-lg ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    width={600}
                    height={420}
                    className="w-full h-[320px] md:h-[380px] object-cover"
                  />
                </div>

                <div className={isEven ? "lg:order-2" : "lg:order-1"}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-semibold">
                      {s.title}
                    </h3>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {s.paragraph}
                  </p>

                  <div className="space-y-3">
                    {s.points.map((p) => (
                      <div key={p} className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex gap-3">
                    <Button asChild>
                      <Link href="/contact#contact-form">Consult with us</Link>
                    </Button>
                    <Button variant="secondary" onClick={() => scrollToId("core")}>
                      Back to Services
                    </Button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </section>

      {/* ---------------- Industries We Serve (Slider) ---------------- */}
      <section
        className="relative w-full overflow-hidden py-16 sm:py-20"
        onMouseEnter={() => setIndPaused(true)}
        onMouseLeave={() => setIndPaused(false)}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative container">
          <AnimatedSection animation="fade" delay={0.05}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium tracking-wide text-muted-foreground">
                Industries We Serve
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                Solutions built for diverse industries
              </h2>
              <p className="mt-3 text-muted-foreground">
                We support education, publishing, and corporate teams with scalable,
                accessible, and standards-ready digital content.
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-flex h-2 w-2 rounded-full bg-primary/60" />
                Sliding cards <span className="text-xs">(hover to pause)</span>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={indPrev}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  aria-label="Previous industries"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={indNext}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  aria-label="Next industries"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div
                className="flex gap-6 transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${indTranslatePercent}%)` }}
              >
                {industries.map((it, idx) => {
                  const Icon = it.icon;
                  const highlight = idx === indPage;
                  return (
                    <div
                      key={idx}
                      className={[
                        "shrink-0",
                        indPerView === 1
                          ? "w-full"
                          : indPerView === 2
                          ? "w-1/2"
                          : "w-1/3",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "group relative h-full w-full rounded-2xl border border-border bg-card p-6 sm:p-7",
                          "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                          highlight ? "ring-2 ring-primary/30" : "",
                          prefersReducedMotion
                            ? ""
                            : "animate-[fadeUp_500ms_ease-out]",
                        ].join(" ")}
                      >
                        <span
                          className="
                            pointer-events-none absolute inset-0 rounded-2xl opacity-0
                            bg-gradient-to-br from-primary/10 via-transparent to-transparent
                            transition-opacity duration-300 group-hover:opacity-100
                          "
                        />
                        <div className="relative">
                          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Icon className="h-6 w-6" />
                          </div>
                          <h3 className="text-lg font-semibold">{it.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {it.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              {Array.from({ length: indMaxPage + 1 }).map((_, i) => {
                const isActive = i === indPage;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => indGoTo(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      isActive
                        ? "w-8 bg-foreground"
                        : "w-2.5 bg-muted hover:bg-muted-foreground/40"
                    }`}
                    aria-label={`Go to industries slide ${i + 1}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- OUR PROVEN PROCESS ---------------- */}
      <section className="container py-16 sm:py-20">
        <AnimatedSection animation="fade" delay={0.05}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium tracking-wide text-muted-foreground">
              OUR PROVEN PROCESS
            </p>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
              Our Work Process to Transform Content
            </h2>
            <p className="mt-3 text-muted-foreground">
              We follow a structured and collaborative process to design, develop,
              and deliver high-quality content solutions that are scalable,
              accessible, and aligned with learning and business objectives.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <AnimatedSection
                key={step.step}
                animation="fade"
                delay={0.08 + i * 0.05}
              >
                <div
                  className="
                    group relative rounded-2xl border border-border bg-card p-6 sm:p-7
                    transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
                  "
                >
                  <span
                    className="
                      pointer-events-none absolute inset-0 rounded-2xl opacity-0
                      bg-gradient-to-br from-primary/10 via-transparent to-transparent
                      transition-opacity duration-300 group-hover:opacity-100
                    "
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs font-semibold text-muted-foreground">
                        {step.step}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* ---------------- ASSURANCE TO YOU ---------------- */}
      <section className="relative w-full overflow-hidden py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative container">
          <AnimatedSection animation="fade" delay={0.05}>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium tracking-wide text-muted-foreground">
                ASSURANCE TO YOU
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                Our Commitment & Guarantee
              </h2>
              <p className="mt-3 text-muted-foreground">
                We promise consistent excellence for delivering on time, supporting
                you always, and ensuring every project is handled with care and integrity.
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {assurance.map((a, i) => {
              const Icon = a.icon;
              return (
                <AnimatedSection
                  key={a.title}
                  animation="fade"
                  delay={0.08 + i * 0.05}
                >
                  <div
                    className="
                      group relative rounded-2xl border border-border bg-card p-6 sm:p-7
                      transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
                    "
                  >
                    <span
                      className="
                        pointer-events-none absolute inset-0 rounded-2xl opacity-0
                        bg-gradient-to-br from-primary/10 via-transparent to-transparent
                        transition-opacity duration-300 group-hover:opacity-100
                      "
                    />
                    <div className="relative">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold">{a.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {a.desc}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <div className="mt-10 flex justify-center">
            <Button asChild>
              <Link href="/contact#contact-form">Consult with us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ---------------- RATINGS & REVIEWS (slider) ---------------- */}
      <section
        className="relative w-full overflow-hidden py-16 sm:py-20"
        onMouseEnter={() => setRevPaused(true)}
        onMouseLeave={() => setRevPaused(false)}
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative container">
          <AnimatedSection animation="fade" delay={0.05}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium tracking-wide text-muted-foreground">
                What Our Clients Say
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-semibold">
                Client Reviews, Proven Excellence
              </h2>
              <p className="mt-3 text-muted-foreground">
                See the impact directly through the voices of businesses we’ve helped empower and transform.
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <span className="inline-flex h-2 w-2 rounded-full bg-primary/60" />
                Auto-slide <span className="text-xs">(hover to pause)</span>
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={revPrev}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  aria-label="Previous reviews"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={revNext}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                  aria-label="Next reviews"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div
                className="flex gap-6 transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${revTranslatePercent}%)` }}
              >
                {reviews.map((r, idx) => {
                  const highlight = idx === revPage;
                  return (
                    <div
                      key={idx}
                      className={[
                        "shrink-0",
                        revPerView === 1
                          ? "w-full"
                          : revPerView === 2
                          ? "w-1/2"
                          : "w-1/3",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "group relative h-full w-full rounded-2xl border border-border bg-card p-6 sm:p-7",
                          "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                          highlight ? "ring-2 ring-primary/40 shadow-lg" : "",
                          prefersReducedMotion
                            ? ""
                            : "animate-[fadeUp_500ms_ease-out]",
                        ].join(" ")}
                      >
                        <span
                          className="
                            pointer-events-none absolute inset-0 rounded-2xl opacity-0
                            bg-gradient-to-br from-primary/10 via-transparent to-transparent
                            transition-opacity duration-300 group-hover:opacity-100
                          "
                        />
                        <div className="relative">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Quote className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-foreground">
                                  {r.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {[r.role, r.company].filter(Boolean).join(" • ")}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1">
                              <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => {
                                  const filled =
                                    i < clamp(Math.round(r.rating), 1, 5);
                                  return (
                                    <svg
                                      key={i}
                                      viewBox="0 0 24 24"
                                      className={`h-4 w-4 ${
                                        filled
                                          ? "fill-yellow-400 dark:fill-yellow-300"
                                          : "fill-zinc-200 dark:fill-zinc-700"
                                      }`}
                                      aria-hidden="true"
                                    >
                                      <path d="M12 17.3l-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63 7.19.61-5.46 4.73 1.64 7.03z" />
                                    </svg>
                                  );
                                })}
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {r.rating.toFixed(1)}/5
                              </span>
                            </div>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            “{r.text}”
                          </p>

                          <div className="mt-6 flex items-center justify-between">
                            <div className="h-px flex-1 bg-border" />
                            <span className="mx-3 text-[10px] uppercase tracking-wider text-muted-foreground">
                              Verified
                            </span>
                            <div className="h-px flex-1 bg-border" />
                          </div>
                        </div>

                        <style jsx>{`
                          @keyframes fadeUp {
                            0% {
                              transform: translateY(8px);
                              opacity: 0;
                            }
                            100% {
                              transform: translateY(0);
                              opacity: 1;
                            }
                          }
                        `}</style>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              {Array.from({ length: revMaxPage + 1 }).map((_, i) => {
                const isActive = i === revPage;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => revGoTo(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      isActive
                        ? "w-8 bg-foreground"
                        : "w-2.5 bg-muted hover:bg-muted-foreground/40"
                    }`}
                    aria-label={`Go to review slide ${i + 1}`}
                  />
                );
              })}
            </div>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Tip: Use arrows to navigate • hover to pause
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- CTA SECTION (AFTER REVIEWS) ---------------- */}
      <section className="container pb-20">
        <AnimatedSection animation="fade" delay={0.05}>
          <div className="max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-semibold">
              Let’s Build Your Next Digital Content Solution
            </h2>
            <p className="mt-3 text-muted-foreground text-lg">
              Partner with our expert team to design, develop, and deliver scalable
              solutions tailored to your learning, training, and publishing goals.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="fade" delay={0.08}>
          <div
            className="
              mt-10 relative overflow-hidden rounded-2xl border border-border
              shadow-lg
            "
          >
            {/* BG Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/cta-bg.jpg"
                alt="CTA background"
                fill
                sizes="100vw"
                className="object-cover object-center"
                priority={false}
              />
              {/* Overlay: theme-based (light/dark) */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60 dark:from-black/75 dark:via-black/55 dark:to-black/70" />
              {/* Accent tint */}
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 sm:p-10">
              {/* LEFT CONTENT */}
              <div className="text-white">
                <p className="text-sm font-medium tracking-wide text-white/80">
                  Outsource content services
                </p>
                <h3 className="mt-2 text-3xl sm:text-4xl font-bold leading-tight">
                  Transform learning content into outcomes that scale.
                </h3>
                <div className="mt-5 h-[2px] w-24 bg-white/70 rounded-full" />
                <p className="mt-6 text-white/80 leading-relaxed max-w-xl">
                  Get structured content, conversions, LMS support, and accessible
                  learning assets—built for quality, speed, and consistency across
                  platforms. Share your project requirements and we’ll get back quickly.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 border border-white/15">
                    <CheckCircle2 className="h-4 w-4" />
                    Standards-ready (SCORM/xAPI)
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 border border-white/15">
                    <ShieldCheck className="h-4 w-4" />
                    WCAG Accessibility
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/90 border border-white/15">
                    <Clock className="h-4 w-4" />
                    On-time delivery
                  </span>
                </div>
              </div>

              {/* RIGHT FORM */}
              <div
                className="
                  rounded-2xl border border-white/15 bg-white/10 backdrop-blur
                  p-6 sm:p-7
                "
              >
                <h4 className="text-white text-xl font-semibold">
                  Share Your Project Requirements with Us!
                </h4>

                <form onSubmit={onCtaSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      name="name"
                      value={ctaForm.name}
                      onChange={onCtaChange}
                      placeholder="Name*"
                      className="
                        h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4
                        text-white placeholder:text-white/60 outline-none
                        focus:border-white/40 focus:ring-2 focus:ring-white/20
                      "
                      required
                    />
                    <input
                      name="email"
                      type="email"
                      value={ctaForm.email}
                      onChange={onCtaChange}
                      placeholder="Email*"
                      className="
                        h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4
                        text-white placeholder:text-white/60 outline-none
                        focus:border-white/40 focus:ring-2 focus:ring-white/20
                      "
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      name="phone"
                      value={ctaForm.phone}
                      onChange={onCtaChange}
                      placeholder="Phone*"
                      className="
                        h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4
                        text-white placeholder:text-white/60 outline-none
                        focus:border-white/40 focus:ring-2 focus:ring-white/20
                      "
                      required
                    />
                    <input
                      name="company"
                      value={ctaForm.company}
                      onChange={onCtaChange}
                      placeholder="Company*"
                      className="
                        h-11 w-full rounded-xl border border-white/20 bg-white/10 px-4
                        text-white placeholder:text-white/60 outline-none
                        focus:border-white/40 focus:ring-2 focus:ring-white/20
                      "
                      required
                    />
                  </div>

                  <textarea
                    name="message"
                    value={ctaForm.message}
                    onChange={onCtaChange}
                    placeholder="How can I help you?"
                    className="
                      min-h-[120px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3
                      text-white placeholder:text-white/60 outline-none
                      focus:border-white/40 focus:ring-2 focus:ring-white/20
                    "
                  />

                  <label className="flex items-start gap-3 text-sm text-white/80">
                    <input
                      type="checkbox"
                      checked={ctaForm.subscribe}
                      onChange={onCtaCheckbox}
                      className="mt-1 h-4 w-4 rounded border-white/30 bg-white/10"
                    />
                    <span>
                      Subscribe to receive strategy guides, industry insights, trends reports,
                      and more in your inbox!
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="
                      w-full rounded-xl bg-primary px-5 py-3 text-primary-foreground
                      font-semibold transition
                      hover:brightness-110 active:brightness-95
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30
                    "
                  >
                    Submit
                  </button>

                  <div className="pt-2 text-xs text-white/60">
                    Or contact us directly via{" "}
                    <Link href="/contact#contact-form" className="underline underline-offset-4">
                      contact page
                    </Link>
                    .
                  </div>
                </form>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
