import { createFileRoute } from '@tanstack/react-router';
import { ServicesSection, FaqSection, ContactSection, PageIntro } from '@/components/portfolio';
import { portfolioMeta } from '@/lib/portfolio-meta';
export const Route = createFileRoute('/services')({ head: () => portfolioMeta('Creative Services — Yash Yadav', 'Video editing, content strategy, project management, thumbnail design, and 3D exploration with Yash.'), component: ServicesPage });
function ServicesPage() { return <main><PageIntro eyebrow="From idea to impact" title="YOUR NEXT CREATIVE PARTNER." /><ServicesSection /><FaqSection /><ContactSection /></main>; }