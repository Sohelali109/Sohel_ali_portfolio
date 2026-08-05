'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, ExternalLink, Code, Mail, Moon, Sun, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { loadPortfolioData, savePortfolioData, type PortfolioData } from "@/lib/portfolio-data";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
];

export default function PortfolioPage() {
    const [data, setData] = useState<PortfolioData | null>(null);
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [activeWord, setActiveWord] = useState(0);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        const savedData = loadPortfolioData();
        setData(savedData);
        const savedTheme = window.localStorage.getItem("portfolio-theme") as "dark" | "light" | null;
        if (savedTheme) {
            setTheme(savedTheme);
        }
        setIsAdmin(window.localStorage.getItem("portfolio-admin-auth") === "true");
    }, []);

    useEffect(() => {
        if (!data) {
            return;
        }
        savePortfolioData(data);
    }, [data]);

    useEffect(() => {
        const words = ["React Developer", "Next.js Developer", "UI Developer", "Frontend Engineer"];
        const intervalId = window.setInterval(() => {
            setActiveWord((current) => (current + 1) % words.length);
        }, 1600);
        return () => window.clearInterval(intervalId);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
        window.localStorage.setItem("portfolio-theme", theme);
    }, [theme]);

    if (!data) {
        return null;
    }

    const handleContactSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const message = {
            id: Date.now().toString(),
            name: String(formData.get("name") || ""),
            email: String(formData.get("email") || ""),
            subject: String(formData.get("subject") || ""),
            message: String(formData.get("message") || ""),
            createdAt: new Date().toLocaleDateString(),
            status: "unread" as const,
        };

        setData((current) => current ? { ...current, messages: [message, ...current.messages] } : current);
        form.reset();
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_40%)] text-slate-900 transition-colors duration-300 dark:text-slate-100">
            <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                    <a href="#home" className="text-lg font-semibold tracking-[0.2em] text-white uppercase">
                        {data.settings.websiteTitle}
                    </a>
                    <nav className="hidden items-center gap-6 md:flex">
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-cyan-400">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
                            className="rounded-full border border-white/15 bg-white/10 p-2 text-slate-100 transition hover:bg-white/20"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        {isAdmin && (
                            <Link href="/admin/dashboard" className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                                Admin
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <main id="home">
                <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
                            <Sparkles size={15} />
                            Available for freelance and product teams
                        </div>
                        <p className="text-lg text-slate-400">Hello 👋</p>
                        <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
                            I&apos;m <span className="text-cyan-400">{data.profile.name}</span>
                        </h1>
                        <p className="mt-4 text-xl font-medium text-slate-300">{data.profile.title}</p>
                        <div className="mt-6 min-h-[2rem] text-2xl font-semibold text-cyan-400">
                            {['React Developer', 'Next.js Developer', 'UI Developer', 'Frontend Engineer'][activeWord]}
                        </div>
                        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">{data.profile.tagline}</p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
                                View Projects <ArrowRight size={18} />
                            </a>
                            <a href={data.profile.resumeUrl} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300">
                                <Download size={18} /> Download Resume
                            </a>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-400">
                            <a href={`mailto:${data.profile.email}`} className="flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 transition hover:border-cyan-400 hover:text-cyan-300">
                                <Mail size={16} /> {data.profile.email}
                            </a>
                            <a href={data.profile.github} className="flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 transition hover:border-cyan-400 hover:text-cyan-300">
                                <Code size={16} /> GitHub
                            </a>
                        </div>
                    </motion.div>
                </section>

                <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5 }}
                        className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-black/20 lg:p-12"
                    >
                        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
                            <div className="flex flex-col items-center gap-6 rounded-[1.5rem] border border-white/10 bg-slate-950/50 p-6">
                                <Image src={data.profile.photo} alt="About portrait" width={220} height={220} className="rounded-full border border-cyan-400/40 object-cover" />
                                <div className="text-center">
                                    <h3 className="text-2xl font-semibold text-white">{data.profile.name}</h3>
                                    <p className="mt-2 text-slate-400">{data.profile.title}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">About Me</p>
                                <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Crafting thoughtful interfaces with modern tools.</h2>
                                <p className="mt-6 text-lg leading-8 text-slate-400">{data.about.description}</p>
                                <div className="mt-8 grid gap-6 md:grid-cols-2">
                                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                                        <h3 className="font-semibold text-white">Career Goal</h3>
                                        <p className="mt-2 text-slate-400">{data.about.careerObjective}</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                                        <h3 className="font-semibold text-white">Education</h3>
                                        <p className="mt-2 text-slate-400">{data.about.education}</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                                        <h3 className="font-semibold text-white">Experience</h3>
                                        <p className="mt-2 text-slate-400">{data.about.experience}</p>
                                    </div>
                                    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                                        <h3 className="font-semibold text-white">Location</h3>
                                        <p className="mt-2 text-slate-400">{data.about.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Skills</p>
                            <h2 className="mt-3 text-3xl font-semibold text-white">Core tools I work with</h2>
                        </div>
                    </div>
                    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {data.skills.map((skill, index) => (
                            <motion.div
                                key={skill.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.35, delay: index * 0.06 }}
                                whileHover={{ y: -6, scale: 1.02 }}
                                className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-black/10"
                            >
                                <div className="text-3xl">{skill.icon}</div>
                                <h3 className="mt-4 text-xl font-semibold text-white">{skill.name}</h3>
                                <p className="mt-2 text-sm text-slate-400">{skill.category}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <div className="flex items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Projects</p>
                            <h2 className="mt-3 text-3xl font-semibold text-white">Selected work</h2>
                        </div>
                    </div>
                    <div className="mt-10 grid gap-8 lg:grid-cols-3">
                        {data.projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.4, delay: index * 0.08 }}
                                whileHover={{ y: -8, scale: 1.01 }}
                                className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/20"
                            >
                                <Image src={project.image} alt={project.title} width={640} height={420} className="h-48 w-full object-cover" />
                                <div className="p-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                                        {project.featured && <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold uppercase text-cyan-300">Featured</span>}
                                    </div>
                                    <p className="mt-3 text-sm leading-7 text-slate-400">{project.description}</p>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span key={tech} className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">{tech}</span>
                                        ))}
                                    </div>
                                    <div className="mt-6 flex gap-3">
                                        <a href={project.github} className="flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300">
                                            <Code size={16} /> GitHub
                                        </a>
                                        <a href={project.liveDemo} className="flex items-center gap-2 rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300">
                                            <ExternalLink size={16} /> Live Demo
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <section id="resume" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-lg shadow-black/10 lg:p-12">
                        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Resume</p>
                                <h2 className="mt-3 text-3xl font-semibold text-white">A concise overview of my experience</h2>
                                <p className="mt-4 max-w-2xl text-lg text-slate-400">Open the latest resume or download it for review.</p>
                            </div>
                            <a href={data.profile.resumeUrl} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
                                <Download size={18} /> Download Resume
                            </a>
                        </div>
                    </div>
                </section>

                <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
                    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45 }}
                            className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-lg shadow-black/10"
                        >
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Contact</p>
                            <h2 className="mt-3 text-3xl font-semibold text-white">Let&apos;s create something meaningful</h2>
                            <form onSubmit={handleContactSubmit} className="mt-8 space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <input name="name" required placeholder="Your name" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500" />
                                    <input name="email" type="email" required placeholder="Your email" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500" />
                                </div>
                                <input name="subject" required placeholder="Subject" className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500" />
                                <textarea name="message" required rows={6} placeholder="Write your message here" className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none ring-0 placeholder:text-slate-500" />
                                <button type="submit" className="rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
                                    Send Message
                                </button>
                            </form>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45 }}
                            className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-lg shadow-black/10"
                        >
                            <h3 className="text-2xl font-semibold text-white">Direct contact</h3>
                            <div className="mt-8 space-y-5 text-slate-400">
                                <div>
                                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Email</p>
                                    <a href={`mailto:${data.contact.email}`} className="mt-2 block text-lg text-slate-200 transition hover:text-cyan-300">{data.contact.email}</a>
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Phone</p>
                                    <a href={`tel:${data.contact.phone}`} className="mt-2 block text-lg text-slate-200 transition hover:text-cyan-300">{data.contact.phone}</a>
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">GitHub</p>
                                    <a href={data.contact.github} className="mt-2 block text-lg text-slate-200 transition hover:text-cyan-300">{data.contact.github}</a>
                                </div>
                                <div>
                                    <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Location</p>
                                    <p className="mt-2 text-lg text-slate-200">{data.contact.address}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-white/10 bg-slate-950/80">
                <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between lg:px-8">
                    <div>
                        <p className="font-semibold text-white">{data.profile.name}</p>
                        <p>{data.profile.title}</p>
                    </div>
                    <div className="flex gap-4">
                        <a href={data.contact.github} className="transition hover:text-cyan-300">GitHub</a>
                        <a href={data.contact.linkedin} className="transition hover:text-cyan-300">LinkedIn</a>
                        <a href={`mailto:${data.contact.email}`} className="transition hover:text-cyan-300">Email</a>
                    </div>
                    <a href="#home" className="transition hover:text-cyan-300">Back to top ↑</a>
                </div>
            </footer>
        </div >
    );
}
