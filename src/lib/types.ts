export type SiteContent = { id: string; heroStatement: string; about: string };
export type TeamMember = { id: string; name: string; position: string; description: string; imageUrl: string; sortOrder: number };
export type GalleryImage = { id: string; imageUrl: string; alt: string; sortOrder: number };
export type Review = { id: string; name: string; comment: string; stars: number; approved: boolean; createdAt: string };
export type Profile = { id: string; slug: string; name: string; description: string; imageUrl: string };
export type SiteData = { content: SiteContent | null; team: TeamMember[]; gallery: GalleryImage[] };
