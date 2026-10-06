import { createFileRoute } from '@tanstack/react-router';
import { AboutSection, ExperienceSection, ClientsSection, ContactSection, PageIntro } from '@/components/portfolio';
import { portfolioMeta } from '@/lib/portfolio-meta';
export const Route = createFileRoute('/about')({ head: () => portfolioMeta('About Yash — Stories, Strategy & Creative Curiosity', 'Meet Yash Yadav, a video editor, content strategist, project manager, thumbnail artist, and aspiring 3D artist.'), component: AboutPage });
function AboutPage() { return <main><PageIntro eyebrow="The person behind the pixels" title="HEY, I’M YASH." /><AboutSection /><ExperienceSection /><ClientsSection /><ContactSection /></main>; }