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
