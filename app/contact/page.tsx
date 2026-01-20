"use client";

import Image from "next/image";
import { useEffect } from "react";
import {
  Mail,
  Phone,
  Clock,
  ExternalLink,
  Instagram,
  Linkedin,
  Facebook,
  Twitter,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/animated-section";

const bannerImage = "/images/hero-background.jpg";
const infoImage = "/images/about/18771.jpg";

type SocialLink = {
  name: string;
  href: string;
  icon: React.ElementType;
  textClass: string;
  badgeClass: string;
};

const socialLinks: SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: Instagram,
    textClass: "text-pink-600 dark:text-pink-400",
    badgeClass: "bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Linkedin,
    textClass: "text-sky-700 dark:text-sky-400",
    badgeClass: "bg-gradient-to-br from-sky-600 to-blue-700",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: Facebook,
    textClass: "text-blue-700 dark:text-blue-400",
    badgeClass: "bg-gradient-to-br from-blue-600 to-indigo-700",
  },
  {
    name: "Twitter",
    href: "https://x.com/",
    icon: Twitter,
    textClass: "text-slate-800 dark:text-slate-200",
    badgeClass: "bg-gradient-to-br from-slate-800 to-slate-600",
  },
];

export default function ContactPage() {
  useEffect(() => {
    if (window.location.hash) {
      const element = document.getElementById(window.location.hash.substring(1));
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      {/* Hero Banner Section */}
      <section className="relative w-full h-[380px] md:h-[420px] flex items-center justify-center overflow-hidden">
        <Image
          src={bannerImage}
          alt="Contact Banner Background"
          fill
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 blur-sm"
          style={{ zIndex: 1 }}
          priority
        />
        <div className="absolute inset-0 bg-black/50" style={{ zIndex: 2 }} />
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Get in Touch with Us
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow">
            We&apos;re here to answer your questions and provide the right solution for your business needs.
          </p>
        </div>
      </section>

      {/* Main Contact/Quote Section */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container">
          <div
            id="contact-form"
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left: Form */}
            <AnimatedSection animation="fade" delay={0.1}>
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-4 leading-tight text-gray-900 dark:text-gray-100">
                  Let&apos;s Connect and Create the Right Solution
                </h2>
                <div className="w-20 h-1 bg-primary mb-6"></div>

                <p className="text-gray-700 dark:text-gray-300 mb-8">
                  Have a question or a project in mind? Please share your details
                  below, and our team will get back to you as soon as possible.
                </p>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                      >
                        Your Name
                      </label>
                      <Input id="name" placeholder="Your name" required />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                      >
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="example@gmail.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                    >
                      Subject
                    </label>
                    <Input id="subject" placeholder="How can we help you?" required />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-200"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full md:w-auto">
                    Send Message
                  </Button>
                </form>
              </div>
            </AnimatedSection>

            {/* Right: Info + Social */}
            <AnimatedSection animation="scale" delay={0.2}>
              <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-lg flex flex-col gap-8 items-center">
                <Image
                  src={infoImage}
                  alt="Contact Info"
                  width={320}
                  height={220}
                  className="rounded-2xl shadow-md w-full max-w-xs object-cover mb-2"
                  style={{ minHeight: 180, maxHeight: 220 }}
                  priority
                />

                <div className="space-y-6 w-full">
                  {/* Email */}
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-gray-100">
                        Email Us
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        info@techbrillsolutions.com
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-gray-100">
                        Call Us
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        +91 88 6077 1100
                      </p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold mb-1 text-gray-900 dark:text-gray-100">
                        Working Hours
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300">
                        Monday - Friday: 9:00 AM - 6:00 PM
                        <br />
                        Saturday: 10:00 AM - 2:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                {/* Follow Us (Professional UI like reference) */}
                <div className="mt-1 w-full">
                  <h4 className="text-lg font-semibold mb-5 text-gray-900 dark:text-gray-100">
                    Follow Us
                  </h4>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                    {socialLinks.map((s) => {
                      const Icon = s.icon;

                      return (
                        <a
                          key={s.name}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.name}
                          className="group flex flex-col items-center text-center"
                        >
                          {/* Big outer circle */}
                          <div
                            className="
                              w-24 h-24 sm:w-28 sm:h-28 rounded-full
                              bg-white dark:bg-gray-900
                              border border-gray-200/60 dark:border-gray-700/60
                              shadow-[0_18px_40px_rgba(0,0,0,0.10)]
                              dark:shadow-[0_18px_40px_rgba(0,0,0,0.35)]
                              flex items-center justify-center
                              transition-all duration-300 ease-out
                              group-hover:-translate-y-1
                              group-hover:shadow-[0_26px_60px_rgba(0,0,0,0.14)]
                              dark:group-hover:shadow-[0_26px_60px_rgba(0,0,0,0.45)]
                            "
                          >
                            {/* Inner rounded-square app icon */}
                            <div
                              className={`
                                w-12 h-12 sm:w-14 sm:h-14 rounded-2xl
                                ${s.badgeClass}
                                flex items-center justify-center
                                shadow-md
                                transition-transform duration-300 ease-out
                                group-hover:scale-110 group-hover:rotate-3
                              `}
                            >
                              <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                            </div>
                          </div>

                          {/* Label row */}
                          <div
                            className={`
                              mt-4 inline-flex items-center gap-2
                              text-base font-semibold
                              ${s.textClass}
                              transition-all duration-200
                              group-hover:underline
                            `}
                          >
                            <ExternalLink
                              className="
                                w-5 h-5
                                transition-transform duration-200
                                group-hover:-translate-y-0.5 group-hover:translate-x-0.5
                              "
                            />
                            <span>{s.name}</span>
                          </div>
                        </a>
                      );
                    })}
                  </div>

                  <p className="mt-5 text-sm text-gray-600 dark:text-gray-300">
                    Stay connected for updates, work highlights, and announcements.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
