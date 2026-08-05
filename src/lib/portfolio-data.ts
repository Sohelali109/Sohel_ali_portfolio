export type Skill = {
    id: string;
    name: string;
    category: string;
    icon: string;
};

export type Project = {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    github: string;
    liveDemo: string;
    featured: boolean;
    features: string[];
};

export type MessageItem = {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    createdAt: string;
    status: "read" | "unread";
};

export type PortfolioData = {
    profile: {
        name: string;
        title: string;
        tagline: string;
        photo: string;
        email: string;
        phone: string;
        github: string;
        resumeUrl: string;
    };
    about: {
        description: string;
        careerObjective: string;
        education: string;
        experience: string;
        location: string;
    };
    skills: Skill[];
    projects: Project[];
    contact: {
        email: string;
        phone: string;
        github: string;
        linkedin: string;
        address: string;
    };
    messages: MessageItem[];
    settings: {
        websiteTitle: string;
        theme: "dark" | "light";
        seoDescription: string;
    };
};

export const STORAGE_KEY = "sohel-portfolio-data";

const initialSkills: Skill[] = [
    { id: "1", name: "HTML", category: "Frontend", icon: "🧱" },
    { id: "2", name: "CSS", category: "Frontend", icon: "🎨" },
    { id: "3", name: "JavaScript", category: "Frontend", icon: "⚡" },
    { id: "4", name: "TypeScript", category: "Frontend", icon: "🧠" },
    { id: "5", name: "React", category: "Frontend", icon: "⚛️" },
    { id: "6", name: "Next.js", category: "Frontend", icon: "▲" },
    { id: "7", name: "Tailwind CSS", category: "Styling", icon: "🌊" },
    { id: "8", name: "GitHub", category: "Workflow", icon: "🐙" },
];

const initialProjects: Project[] = [
    {
        id: "p1",
        title: "School Website",
        description: "A polished, fast-loading school portal built for smooth navigation.",
        image: "/project-1.svg",
        technologies: ["React", "Tailwind CSS"],
        github: "https://github.com/Sohelali109",
        liveDemo: "https://example.com",
        featured: true,
        features: ["Responsive layout", "Interactive admissions section", "Accessible UI"],
    },
    {
        id: "p2",
        title: "Creative Agency Landing Page",
        description: "A modern landing page with storytelling sections and animated reveals.",
        image: "/project-2.svg",
        technologies: ["Next.js", "Framer Motion"],
        github: "https://github.com/Sohelali109",
        liveDemo: "https://example.com",
        featured: true,
        features: ["Animated transitions", "Sticky navigation", "Performance-focused design"],
    },
    {
        id: "p3",
        title: "Dashboard Experience",
        description: "A sleek, data-driven UI for product analytics and team reporting.",
        image: "/project-3.svg",
        technologies: ["TypeScript", "Tailwind CSS"],
        github: "https://github.com/Sohelali109",
        liveDemo: "https://example.com",
        featured: false,
        features: ["Clean card system", "Theme-ready layout", "Reusable components"],
    },
];

const initialMessages: MessageItem[] = [
    {
        id: "m1",
        name: "Asha Patel",
        email: "asha@example.com",
        subject: "New project idea",
        message: "I would love to discuss a product redesign for my brand.",
        createdAt: "2026-08-01",
        status: "unread",
    },
];

export const defaultPortfolioData: PortfolioData = {
    profile: {
        name: "Sohel Ali",
        title: "Frontend Developer",
        tagline: "Building fast, responsive, and user-friendly web experiences.",
        photo: "/profile.svg",
        email: "sohelkhan876984@gmail.com",
        phone: "+91 8290515412",
        github: "https://github.com/Sohelali109",
        resumeUrl: "/resume.pdf",
    },
    about: {
        description:
            "I am a frontend developer focused on building elegant interfaces that blend aesthetics with usability. I enjoy translating ideas into polished, responsive experiences.",
        careerObjective:
            "To build impactful digital products that feel effortless for users and are maintainable for teams.",
        education: "B.Tech in Computer Science, Rajasthan",
        experience: "3+ years crafting modern web interfaces and design systems",
        location: "Rajasthan, India",
    },
    skills: initialSkills,
    projects: initialProjects,
    contact: {
        email: "sohelkhan876984@gmail.com",
        phone: "+91 8290515412",
        github: "https://github.com/Sohelali109",
        linkedin: "https://www.linkedin.com",
        address: "Rajasthan, India",
    },
    messages: initialMessages,
    settings: {
        websiteTitle: "Sohel Ali Portfolio",
        theme: "dark",
        seoDescription: "Portfolio website for Sohel Ali, a frontend developer building modern web experiences.",
    },
};

export function getDefaultPortfolioData(): PortfolioData {
    return JSON.parse(JSON.stringify(defaultPortfolioData));
}

export function loadPortfolioData(): PortfolioData {
    if (typeof window === "undefined") {
        return getDefaultPortfolioData();
    }

    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) {
            return getDefaultPortfolioData();
        }
        const parsed = JSON.parse(saved) as PortfolioData;
        return {
            ...getDefaultPortfolioData(),
            ...parsed,
            profile: { ...getDefaultPortfolioData().profile, ...(parsed.profile ?? {}) },
            about: { ...getDefaultPortfolioData().about, ...(parsed.about ?? {}) },
            contact: { ...getDefaultPortfolioData().contact, ...(parsed.contact ?? {}) },
            settings: { ...getDefaultPortfolioData().settings, ...(parsed.settings ?? {}) },
            skills: parsed.skills ?? getDefaultPortfolioData().skills,
            projects: parsed.projects ?? getDefaultPortfolioData().projects,
            messages: parsed.messages ?? getDefaultPortfolioData().messages,
        };
    } catch {
        return getDefaultPortfolioData();
    }
}

export function savePortfolioData(data: PortfolioData) {
    if (typeof window === "undefined") {
        return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
