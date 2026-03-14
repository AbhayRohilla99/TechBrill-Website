"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/animated-section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const quickServices = [
  {
    title: "LMS Solutions",
    description:
      "Scalable LMS platforms to manage, deliver, and track digital learning efficiently.",
    icon: GraduationCap,
    targetId: "lms-solutions",
  },
  {
    title: "eLearning & Corporate Training",
    description:
      "Engaging training solutions for onboarding, compliance, and skill development.",
    icon: BookOpen,
    targetId: "elearning-corporate-training",
  },
  {
    title: "Content Conversion & Digitization",
    description:
      "Transforming legacy content into structured, digital-ready formats.",
    icon: RefreshCw,
    targetId: "content-conversion-digitization",
  },
  {
    title: "Accessibility & Compliance",
    description:
      "WCAG-compliant content ensuring inclusive learning experiences.",
    icon: ShieldCheck,
    targetId: "accessibility-compliance",
  },
];

export default function ServicesSection() {
  const scrollToSection = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Intro Section */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row items-center gap-9">
            {/* Left: Image */}
            <motion.div
              className="w-full md:w-1/2 flex items-center justify-center"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative w-full">
                <div className="relative w-full h-[500px] rounded-xl overflow-hidden">
                  <Image
                    src="/images/services/web-design-hero.jpg"
                    alt="Code editor with web development code"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                <motion.div
                  className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-800 p-3 md:p-4 rounded-lg shadow-lg max-w-xs text-center border border-gray-100 dark:border-gray-700"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <blockquote className="text-xs md:text-sm italic text-gray-700 dark:text-gray-300">
                    &ldquo;Your content vision is carefully transformed into
                    engaging, accessible, and impactful digital experiences.&rdquo;
                  </blockquote>
                </motion.div>
              </div>
            </motion.div>

            {/* Right: Text */}
            <motion.div
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-sm font-semibold uppercase tracking-wide text-red-600 dark:text-blue-400 mb-3">
               TRANSFORMING CONTENT INTO DIGITAL EXPERIENCES
              </h3>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                Empowering Businesses with Scalable Digital Content Solutions
              </h2>

              <div className="h-1 w-28 bg-red-600 mb-3" />

              <p className="text-gray-600 dark:text-white mb-2">
                Digital Content Solutions help organizations transform
                traditional content into engaging, accessible, and scalable
                digital experiences. By leveraging modern technologies and
                structured workflows, businesses can deliver knowledge,
                training, and information more efficiently across multiple
                platforms and devices.
              </p>

              <p className="text-gray-600 dark:text-white mb-5">
                At Techbrill Solutions, we provide comprehensive digital content
                services including content digitization, eLearning development,
                multimedia integration, and content management solutions.
              </p>

              <p className="text-gray-600 dark:text-white mb-5">
                Our team of content strategists, designers, and technology
                experts works closely with clients to develop tailored solutions
                that align with their business goals. We are committed to
                delivering innovative digital content experiences that help
                organizations educate, engage, and grow in an increasingly
                digital world.
              </p>

              <AnimatedSection animation="fade" delay={0.6}>
                <Link href="/contact">
                  <Button className="group bg-blue-800 hover:bg-red-700 dark:bg-blue-700">
                    Consult with us
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        repeatDelay: 3,
                        duration: 0.8,
                      }}
                    >
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </motion.div>
                  </Button>
                </Link>
              </AnimatedSection>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="pt-13 pb-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Heading First */}
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-red-600 dark:text-blue-400">
              CORE OFFERINGS
            </h2>

            <h2 className="mt-2 text-2xl mx-auto max-w-5xl sm:text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              Comprehensive Content Solutions for Your Business
            </h2>

            <div className="h-1 w-20 bg-red-600 mx-auto mt-4 mb-4"></div>

            <h3 className="text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mt-1 leading-relaxed">
              Offering comprehensive LMS, eLearning, corporate training, and
              content conversion services tailored to education, enterprises,
              and publishing organizations.
            </h3>
          </div>

          {/* Quick Service Cards - moved under heading */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
            {quickServices.map((service, index) => {
              const IconComponent = service.icon;

              return (
                <motion.button
                  key={service.title}
                  onClick={() => scrollToSection(service.targetId)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="text-left rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300 p-8"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center mb-6 border border-gray-100 dark:border-gray-700">
                    <IconComponent className="w-8 h-8 text-slate-800 dark:text-white" />
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white leading-snug mb-5">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-300 text-base leading-8">
                    {service.description}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* LMS Solutions */}
          <div
            id="lms-solutions"
            className="scroll-mt-28 flex flex-col md:flex-row items-start gap-10 mb-16"
          >
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Learning Management System (LMS) Solutions
              </h3>
              <p className="text-gray-600 dark:text-white mb-4">
                We design and implement scalable Learning Management System
                solutions that enable organizations to deliver, manage, and
                track digital learning programs efficiently.
              </p>
              <ul className="list-disc list-inside text-gray-500 dark:text-white space-y-2 ml-2">
                <li>LMS Setup – Platform configuration</li>
                <li>User Management – Role-based access</li>
                <li>Learning Analytics – Performance insights</li>
                <li>Ongoing Support and optimization</li>
              </ul>

              <Button asChild className="mt-4">
                <a href="/services/it-services/ai-ml-development">
                  Explore more
                </a>
              </Button>
            </div>

            <div className="w-full md:w-1/2">
              <Carousel
                opts={{ align: "start", loop: true }}
                plugins={[Autoplay({ delay: 3500 })]}
              >
                <CarouselContent>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/austin-distel-gUIJ0YszPig-unsplash.jpg"
                        alt="LMS Solutions"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/annie-spratt-QckxruozjRg-unsplash.jpg"
                        alt="LMS Platform"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
              </Carousel>
            </div>
          </div>

          {/* eLearning & Corporate Training */}
          <div
            id="elearning-corporate-training"
            className="scroll-mt-28 flex flex-col md:flex-row-reverse items-start gap-10 mb-16"
          >
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                eLearning & Corporate Training Solutions
              </h3>
              <p className="text-gray-600 dark:text-white mb-4">
                We develop engaging eLearning and corporate training solutions
                for onboarding, compliance, and skill development.
              </p>
              <ul className="list-disc list-inside text-gray-500 dark:text-white space-y-2 ml-2">
                <li>Self-Paced Learning</li>
                <li>Instructor-Led Training</li>
                <li>Interactive Content</li>
                <li>Performance Tracking</li>
              </ul>

              <Button asChild className="mt-4">
                <a href="/services/ai-automation/generative-ai">
                  Explore more
                </a>
              </Button>
            </div>

            <div className="w-full md:w-1/2">
              <Carousel
                opts={{ align: "start", loop: true }}
                plugins={[Autoplay({ delay: 4000 })]}
              >
                <CarouselContent>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/christopher-gower-m_HRfLhgABo-unsplash.jpg"
                        alt="eLearning Solutions"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/web-design-hero.jpg"
                        alt="Corporate Training"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
              </Carousel>
            </div>
          </div>

          {/* Content Conversion & Digitization */}
          <div
            id="content-conversion-digitization"
            className="scroll-mt-28 flex flex-col md:flex-row items-start gap-10 mb-16"
          >
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Content Conversion & Digitization
              </h3>
              <p className="text-gray-600 dark:text-white mb-4">
                We convert legacy and print content into structured digital
                formats.
              </p>
              <ul className="list-disc list-inside text-gray-500 dark:text-white space-y-2 ml-2">
                <li>PDF & Word Conversion</li>
                <li>XML, HTML, ePub outputs</li>
                <li>Content Structuring</li>
                <li>Mobile optimization</li>
              </ul>

              <Button asChild className="mt-4">
                <a href="/services/it-services/ai-ml-development">
                  Explore more
                </a>
              </Button>
            </div>

            <div className="w-full md:w-1/2">
              <Carousel
                opts={{ align: "start", loop: true }}
                plugins={[Autoplay({ delay: 4500 })]}
              >
                <CarouselContent>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/campaign-creators-pypeCEaJeZY-unsplash.jpg"
                        alt="Content Conversion"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/nubelson-fernandes-UcYBL5V0xWQ-unsplash.jpg"
                        alt="Content Digitization"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
              </Carousel>
            </div>
          </div>

          {/* Content Accessibility & Compliance */}
          <div
            id="accessibility-compliance"
            className="scroll-mt-28 flex flex-col md:flex-row-reverse items-start gap-10 mb-16"
          >
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                Content Accessibility & Compliance
              </h3>
              <p className="text-gray-600 dark:text-white mb-4">
                We ensure digital content meets global accessibility standards.
              </p>
              <ul className="list-disc list-inside text-gray-500 dark:text-white space-y-2 ml-2">
                <li>Inclusive Design</li>
                <li>Accessible eLearning</li>
                <li>Accessibility Testing</li>
                <li>Compliance Reports</li>
              </ul>

              <Button asChild className="mt-4">
                <a href="/services/ai-automation/data-analytics">
                  Explore more
                </a>
              </Button>
            </div>

            <div className="w-full md:w-1/2">
              <Carousel
                opts={{ align: "start", loop: true }}
                plugins={[Autoplay({ delay: 3800 })]}
              >
                <CarouselContent>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/christina-wocintechchat-com-qZYNQp_Lm3o-unsplash.jpg"
                        alt="Accessibility Compliance"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                  <CarouselItem>
                    <div className="rounded-md overflow-hidden">
                      <Image
                        src="/images/services/austin-distel-gUIJ0YszPig-unsplash.jpg"
                        alt="Compliance Support"
                        width={600}
                        height={400}
                        className="object-cover w-full h-[300px]"
                      />
                    </div>
                  </CarouselItem>
                </CarouselContent>
              </Carousel>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}