'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { loadPortfolioData, savePortfolioData, type MessageItem, type PortfolioData, type Project, type Skill } from "@/lib/portfolio-data";

const tabs = [
    { id: "overview", label: "Overview" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
    { id: "profile", label: "Profile Photo" },
    { id: "messages", label: "Messages" },
    { id: "settings", label: "Settings" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function AdminDashboard() {
    const router = useRouter();
    const [data, setData] = useState<PortfolioData | null>(null);
    const [activeTab, setActiveTab] = useState<TabId>("overview");
    const [skillDraft, setSkillDraft] = useState({ name: "", category: "", icon: "✨" });
    const [projectDraft, setProjectDraft] = useState({ title: "", description: "", github: "", liveDemo: "", technologies: "", featured: false });

    useEffect(() => {
        const storedAuth = window.localStorage.getItem("portfolio-admin-auth");
        if (storedAuth !== "true") {
            router.replace("/admin/login");
            return;
        }

        const loaded = loadPortfolioData();
        setData(loaded);
    }, [router]);

    useEffect(() => {
        if (data) {
            savePortfolioData(data);
        }
    }, [data]);

    const stats = useMemo(() => {
        if (!data) {
            return { projects: 0, skills: 0, messages: 0, resume: 0 };
        }
        return {
            projects: data.projects.length,
            skills: data.skills.length,
            messages: data.messages.filter((message) => message.status === "unread").length,
            resume: data.profile.resumeUrl ? 1 : 0,
        };
    }, [data]);

    if (!data) {
        return null;
    }

    const updateData = (updater: (current: PortfolioData) => PortfolioData) => {
        setData((current) => (current ? updater(current) : current));
    };

    const addSkill = () => {
        if (!skillDraft.name.trim()) return;
        updateData((current) => ({
            ...current,
            skills: [
                ...current.skills,
                {
                    id: Date.now().toString(),
                    name: skillDraft.name,
                    category: skillDraft.category || "General",
                    icon: skillDraft.icon || "✨",
                },
            ],
        }));
        setSkillDraft({ name: "", category: "", icon: "✨" });
    };

    const deleteSkill = (id: string) => {
        updateData((current) => ({ ...current, skills: current.skills.filter((skill) => skill.id !== id) }));
    };

    const addProject = () => {
        if (!projectDraft.title.trim()) return;
        updateData((current) => ({
            ...current,
            projects: [
                ...current.projects,
                {
                    id: Date.now().toString(),
                    title: projectDraft.title,
                    description: projectDraft.description,
                    image: "/project-3.svg",
                    technologies: projectDraft.technologies.split(",").map((item) => item.trim()).filter(Boolean),
                    github: projectDraft.github || "https://github.com/Sohelali109",
                    liveDemo: projectDraft.liveDemo || "https://example.com",
                    featured: projectDraft.featured,
                    features: ["New feature"],
                },
            ],
        }));
        setProjectDraft({ title: "", description: "", github: "", liveDemo: "", technologies: "", featured: false });
    };

    const deleteProject = (id: string) => {
        updateData((current) => ({ ...current, projects: current.projects.filter((project) => project.id !== id) }));
    };

    const toggleMessageStatus = (id: string) => {
        updateData((current) => ({
            ...current,
            messages: current.messages.map((message) => (message.id === id ? { ...message, status: message.status === "read" ? "unread" : "read" } : message)),
        }));
    };

    const deleteMessage = (id: string) => {
        updateData((current) => ({ ...current, messages: current.messages.filter((message) => message.id !== id) }));
    };

    const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            updateData((current) => ({ ...current, profile: { ...current.profile, photo: reader.result as string } }));
        };
        reader.readAsDataURL(file);
    };

    const handleResumeUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            updateData((current) => ({ ...current, profile: { ...current.profile, resumeUrl: reader.result as string } }));
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="flex min-h-screen flex-col lg:flex-row">
                <aside className="w-full border-b border-white/10 bg-slate-900/80 p-6 lg:w-72 lg:border-b-0 lg:border-r">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Admin</p>
                            <h1 className="mt-2 text-2xl font-semibold">Dashboard</h1>
                        </div>
                        <button onClick={() => { window.localStorage.removeItem("portfolio-admin-auth"); router.push("/admin/login"); }} className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-300">
                            Logout
                        </button>
                    </div>
                    <nav className="mt-8 space-y-2">
                        {tabs.map((tab) => (
                            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`block w-full rounded-2xl px-4 py-3 text-left text-sm transition ${activeTab === tab.id ? "bg-cyan-500 text-slate-950" : "bg-slate-950/60 text-slate-300 hover:bg-slate-800"}`}>
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </aside>

                <main className="flex-1 p-6 lg:p-10">
                    {activeTab === "overview" && (
                        <div className="space-y-6">
                            <div>
                                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Overview</p>
                                <h2 className="mt-3 text-3xl font-semibold text-white">Welcome back</h2>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
                                    <p className="text-sm text-slate-400">Projects</p>
                                    <p className="mt-3 text-3xl font-semibold text-white">{stats.projects}</p>
                                </div>
                                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
                                    <p className="text-sm text-slate-400">Skills</p>
                                    <p className="mt-3 text-3xl font-semibold text-white">{stats.skills}</p>
                                </div>
                                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
                                    <p className="text-sm text-slate-400">Unread Messages</p>
                                    <p className="mt-3 text-3xl font-semibold text-white">{stats.messages}</p>
                                </div>
                                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6">
                                    <p className="text-sm text-slate-400">Resume</p>
                                    <p className="mt-3 text-3xl font-semibold text-white">{stats.resume ? "Ready" : "Missing"}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "about" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Manage About</h2>
                            <div className="mt-6 grid gap-4 md:grid-cols-2">
                                <label className="text-sm text-slate-400">Name<input value={data.profile.name} onChange={(event) => updateData((current) => ({ ...current, profile: { ...current.profile, name: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Designation<input value={data.profile.title} onChange={(event) => updateData((current) => ({ ...current, profile: { ...current.profile, title: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400 md:col-span-2">About<textarea value={data.about.description} onChange={(event) => updateData((current) => ({ ...current, about: { ...current.about, description: event.target.value } }))} rows={5} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Career Objective<input value={data.about.careerObjective} onChange={(event) => updateData((current) => ({ ...current, about: { ...current.about, careerObjective: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Education<input value={data.about.education} onChange={(event) => updateData((current) => ({ ...current, about: { ...current.about, education: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Experience<input value={data.about.experience} onChange={(event) => updateData((current) => ({ ...current, about: { ...current.about, experience: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Location<input value={data.about.location} onChange={(event) => updateData((current) => ({ ...current, about: { ...current.about, location: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Tagline<input value={data.profile.tagline} onChange={(event) => updateData((current) => ({ ...current, profile: { ...current.profile, tagline: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                            </div>
                        </div>
                    )}

                    {activeTab === "skills" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Manage Skills</h2>
                            <div className="mt-6 grid gap-4 md:grid-cols-3">
                                <input value={skillDraft.name} onChange={(event) => setSkillDraft((current) => ({ ...current, name: event.target.value }))} placeholder="Skill name" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                <input value={skillDraft.category} onChange={(event) => setSkillDraft((current) => ({ ...current, category: event.target.value }))} placeholder="Category" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                <input value={skillDraft.icon} onChange={(event) => setSkillDraft((current) => ({ ...current, icon: event.target.value }))} placeholder="Icon" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                            </div>
                            <button onClick={addSkill} className="mt-4 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950">Add Skill</button>
                            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
                                <table className="min-w-full text-left text-sm text-slate-300">
                                    <thead className="bg-slate-950/80 text-slate-400">
                                        <tr>
                                            <th className="px-4 py-3">Skill</th>
                                            <th className="px-4 py-3">Category</th>
                                            <th className="px-4 py-3">Icon</th>
                                            <th className="px-4 py-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.skills.map((skill) => (
                                            <tr key={skill.id} className="border-t border-white/10">
                                                <td className="px-4 py-3 text-slate-100">{skill.name}</td>
                                                <td className="px-4 py-3">{skill.category}</td>
                                                <td className="px-4 py-3">{skill.icon}</td>
                                                <td className="px-4 py-3"><button onClick={() => deleteSkill(skill.id)} className="text-red-400">Delete</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === "projects" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Manage Projects</h2>
                            <div className="mt-6 grid gap-4 md:grid-cols-2">
                                <input value={projectDraft.title} onChange={(event) => setProjectDraft((current) => ({ ...current, title: event.target.value }))} placeholder="Project title" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                <input value={projectDraft.technologies} onChange={(event) => setProjectDraft((current) => ({ ...current, technologies: event.target.value }))} placeholder="Technologies (comma separated)" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                <textarea value={projectDraft.description} onChange={(event) => setProjectDraft((current) => ({ ...current, description: event.target.value }))} rows={4} placeholder="Project description" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 md:col-span-2" />
                                <input value={projectDraft.github} onChange={(event) => setProjectDraft((current) => ({ ...current, github: event.target.value }))} placeholder="GitHub link" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                <input value={projectDraft.liveDemo} onChange={(event) => setProjectDraft((current) => ({ ...current, liveDemo: event.target.value }))} placeholder="Live demo link" className="rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                <label className="flex items-center gap-2 text-sm text-slate-400">
                                    <input type="checkbox" checked={projectDraft.featured} onChange={(event) => setProjectDraft((current) => ({ ...current, featured: event.target.checked }))} /> Featured project
                                </label>
                            </div>
                            <button onClick={addProject} className="mt-4 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950">Add Project</button>
                            <div className="mt-8 space-y-4">
                                {data.projects.map((project) => (
                                    <div key={project.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-950/70 p-4 md:flex-row md:items-center md:justify-between">
                                        <div>
                                            <p className="font-semibold text-white">{project.title}</p>
                                            <p className="mt-1 text-sm text-slate-400">{project.description}</p>
                                        </div>
                                        <button onClick={() => deleteProject(project.id)} className="text-red-400">Delete</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "resume" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Manage Resume</h2>
                            <div className="mt-6 space-y-4">
                                <label className="block text-sm text-slate-400">Upload resume<input type="file" accept="application/pdf" onChange={handleResumeUpload} className="mt-2 block w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <a href={data.profile.resumeUrl} className="inline-flex items-center rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950">Download Current Resume</a>
                            </div>
                        </div>
                    )}

                    {activeTab === "contact" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Manage Contact</h2>
                            <div className="mt-6 grid gap-4 md:grid-cols-2">
                                <label className="text-sm text-slate-400">Email<input value={data.contact.email} onChange={(event) => updateData((current) => ({ ...current, contact: { ...current.contact, email: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Phone<input value={data.contact.phone} onChange={(event) => updateData((current) => ({ ...current, contact: { ...current.contact, phone: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">GitHub<input value={data.contact.github} onChange={(event) => updateData((current) => ({ ...current, contact: { ...current.contact, github: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">LinkedIn<input value={data.contact.linkedin} onChange={(event) => updateData((current) => ({ ...current, contact: { ...current.contact, linkedin: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400 md:col-span-2">Address<input value={data.contact.address} onChange={(event) => updateData((current) => ({ ...current, contact: { ...current.contact, address: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                            </div>
                        </div>
                    )}

                    {activeTab === "profile" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Manage Profile Photo</h2>
                            <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-center">
                                <Image src={data.profile.photo} alt="Profile preview" width={220} height={220} className="rounded-full border border-cyan-400/40 object-cover" />
                                <label className="text-sm text-slate-400">
                                    Upload image
                                    <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhotoUpload} className="mt-2 block w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" />
                                </label>
                            </div>
                        </div>
                    )}

                    {activeTab === "messages" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Messages</h2>
                            <div className="mt-8 space-y-4">
                                {data.messages.map((message) => (
                                    <div key={message.id} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <p className="font-semibold text-white">{message.name}</p>
                                                <p className="text-sm text-slate-400">{message.subject}</p>
                                            </div>
                                            <span className={`rounded-full px-3 py-1 text-xs uppercase ${message.status === "unread" ? "bg-cyan-500/15 text-cyan-300" : "bg-slate-800 text-slate-400"}`}>{message.status}</span>
                                        </div>
                                        <p className="mt-3 text-sm text-slate-400">{message.message}</p>
                                        <div className="mt-4 flex gap-3">
                                            <button onClick={() => toggleMessageStatus(message.id)} className="rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-300">Mark {message.status === "read" ? "Unread" : "Read"}</button>
                                            <button onClick={() => deleteMessage(message.id)} className="rounded-full border border-red-500/40 px-3 py-2 text-sm text-red-400">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "settings" && (
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
                            <h2 className="text-2xl font-semibold text-white">Settings</h2>
                            <div className="mt-6 grid gap-4 md:grid-cols-2">
                                <label className="text-sm text-slate-400">Website Title<input value={data.settings.websiteTitle} onChange={(event) => updateData((current) => ({ ...current, settings: { ...current.settings, websiteTitle: event.target.value } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                                <label className="text-sm text-slate-400">Theme<select value={data.settings.theme} onChange={(event) => updateData((current) => ({ ...current, settings: { ...current.settings, theme: event.target.value as "dark" | "light" } }))} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100">
                                    <option value="dark">Dark</option>
                                    <option value="light">Light</option>
                                </select></label>
                                <label className="text-sm text-slate-400 md:col-span-2">SEO Description<textarea value={data.settings.seoDescription} onChange={(event) => updateData((current) => ({ ...current, settings: { ...current.settings, seoDescription: event.target.value } }))} rows={4} className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100" /></label>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
