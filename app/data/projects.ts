import { PROJECT_DESCRIPTIONS } from "./project-descriptions";

export type Project = {
    slug: string;
    title: string;
    role: string;
    subtitle?: string;
    description: string;
    highlights: readonly string[];
    tech: readonly string[];
    github: string;
    live: string;
    featured: boolean;
    year: string;
    image: string;
    category?: string;
    status?: string;
};

type ProjectCore = Omit<Project, "description">;

const projectCoreList: readonly ProjectCore[] = [
    {
        slug: "dzikra",
        title: "Dzikra",
        role: "Mobile Developer",
        subtitle: "Habit & worship mobile app",
        highlights: [
            "Live on Google Play Store with Firebase backend and real-time sync.",
            "Notification-driven habit loops designed for high-mobility users.",
            "Gentle routine tracking and consistency-focused UX for daily worship.",
            "Built with Flutter, Dart, Firebase, and GetX architecture.",
        ],
        tech: ["Flutter", "Dart", "Firebase", "GetX"],
        github: "https://play.google.com/store/apps/details?id=id.bigio.dzikra&hl=en",
        live: "https://play.google.com/store/apps/details?id=id.bigio.dzikra&hl=en",
        featured: true,
        year: "2024",
        image: "/images/projects/bks.webp",
        category: "Mobile App",
        status: "Live (Google Play Store)",
    },
    {
        slug: "raisehand",
        title: "Raisehand",
        role: "Mobile Engineer",
        subtitle: "Internal attendance system",
        highlights: [
            "Production employee attendance app for Inovasi360 and Bigio.",
            "Features GPS-based check-in and location-verified attendance tracking.",
            "Push notifications and automated leave request workflows in a single app.",
            "Deployed on Google Play Store and used daily across the organization.",
        ],
        tech: ["Flutter", "Dart", "Firebase", "GetX"],
        github: "https://play.google.com/store/apps/details?id=id.inovasi360.attendapp&hl=en&pli=1",
        live: "https://play.google.com/store/apps/details?id=id.inovasi360.attendapp&hl=en&pli=1",
        featured: true,
        year: "2024",
        image: "/images/projects/atms.webp",
        category: "Mobile App",
        status: "Live (Google Play Store)",
    },
    {
        slug: "eztix-id",
        title: "Eztix.id",
        role: "Full-Stack Developer",
        subtitle: "Ticket booking platform",
        highlights: [
            "Web booking platform for browsing events and reviewing ticket details.",
            "Reserving tickets with Firebase-backed authentication.",
            "Brings customer booking and admin management into one operations product.",
            "Responsive Next.js & Tailwind CSS frontend with REST API backend.",
        ],
        tech: ["Next.js", "Firebase", "Tailwind CSS", "TypeScript", "Node.js", "REST API"],
        github: "https://eztix.id/",
        live: "https://eztix.id/",
        featured: true,
        year: "2025",
        image: "/images/projects/melon.webp",
        category: "Web Application",
        status: "Live",
    },
    {
        slug: "room-space-booking",
        title: "Room and Space Booking Website",
        role: "Full-Stack Developer",
        subtitle: "Enterprise reservation system",
        highlights: [
            "Booking system with authentication, user management, and CRUD workflows.",
            "Built to help internal teams manage availability and room administration.",
            "Full-stack implementation from database schema design to responsive UI.",
            "Developed using Laravel MVC architecture, PHP, MySQL, and Tailwind CSS.",
        ],
        tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
        github: "#",
        live: "#",
        featured: false,
        year: "2024",
        image: "/images/projects/bks.webp",
        category: "Web Application",
        status: "Live (Internal / Enterprise)",
    },
    {
        slug: "emonesia",
        title: "Emonesia",
        role: "AI / Mobile Developer",
        subtitle: "AI sentiment analysis platform",
        highlights: [
            "Emotion detection app powered by IndoBERT NLP model analyzing X (Twitter) data.",
            "Filters conversations by keyword and time range with structured reporting.",
            "Transforms unstructured public data into categorized emotional insights.",
            "Provides downloadable CSV reports with Flutter frontend and REST API backend.",
        ],
        tech: ["Flutter", "Dart", "Firebase", "GetX", "REST API", "IndoBERT NLP"],
        github: "https://github.com/razor322/emonesia",
        live: "https://github.com/razor322/emonesia",
        featured: true,
        year: "2024",
        image: "/images/projects/emr.webp",
        category: "AI / Machine Learning",
        status: "Case Study",
    },
    {
        slug: "trolley-petani",
        title: "Trolley Petani",
        role: "Mobile Developer",
        subtitle: "Agri-commerce mobile app",
        highlights: [
            "Lightweight e-commerce app connecting customers directly with local farmers.",
            "Awarded Rising Star recognition at the UNIMAS international competition.",
            "Clear value proposition focused on agricultural impact potential.",
            "Cross-platform mobile application built with Flutter.",
        ],
        tech: ["Flutter", "Dart"],
        github: "https://github.com/razor322/trolley-v2",
        live: "https://github.com/razor322/trolley-v2",
        featured: false,
        year: "2024",
        image: "/images/projects/outfithaven.webp",
        category: "Mobile App",
        status: "Case Study",
    },
    {
        slug: "catering-management-system",
        title: "Catering Management System",
        role: "Full-Stack Developer",
        subtitle: "Operations dashboard",
        highlights: [
            "Management system for orders, inventory, and customer relationships.",
            "Combines service operations into one product surface.",
            "Modern UI built with Next.js, shadcn/ui, and TypeScript.",
            "Backend services developed with Node.js and Express.",
        ],
        tech: ["Next.js", "shadcn/ui", "TypeScript", "Node.js", "Express"],
        github: "https://github.com/razor322/sea-catering",
        live: "https://github.com/razor322/sea-catering",
        featured: false,
        year: "2025",
        image: "/images/projects/dbauto.webp",
        category: "Web Application",
        status: "Case Study",
    },
];

function attachDescription(core: ProjectCore): Project {
    const description = PROJECT_DESCRIPTIONS[core.slug];
    if (description === undefined) {
        throw new Error(`Missing PROJECT_DESCRIPTIONS entry for slug: ${core.slug}`);
    }
    return { ...core, description };
}

export const projects: readonly Project[] = projectCoreList.map(attachDescription);

export const getProjectBySlug = (slug: string): Project | null => {
    return projects.find((project) => project.slug === slug) ?? null;
};
