/**
 * Long-form project blurbs keyed by slug.
 * Kept separate from the main project list so detail routing and static generation stay predictable.
 */
export const PROJECT_DESCRIPTIONS: Readonly<Record<string, string>> = {
    "dzikra":
        "Production mobile app on Google Play Store, built to help users maintain daily worship habits with gentle routine tracking and consistency-focused UX.",
    "raisehand":
        "Production employee attendance app for Inovasi360 and Bigio, featuring GPS-based check-in, push notifications, and automated leave request workflows.",
    "eztix-id":
        "Web booking platform for browsing events, reviewing ticket details, and reserving with Firebase-backed auth.",
    "room-space-booking":
        "Booking system with authentication, user management, and CRUD workflows for room reservation operations.",
    "emonesia":
        "Emotion detection app powered by IndoBERT NLP model, analyzing social media conversations from X (Twitter) by keyword and time range with structured reporting.",
    "trolley-petani":
        "Lightweight e-commerce app connecting customers directly with produce from local farmers and ranchers, built with Flutter.",
    "catering-management-system":
        "Management system for orders, inventory, and customer relationships in catering workflow.",
};

export function getProjectDescription(slug: string): string | undefined {
    return PROJECT_DESCRIPTIONS[slug];
}
