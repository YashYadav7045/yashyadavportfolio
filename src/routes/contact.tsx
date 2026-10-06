import { createFileRoute } from '@tanstack/react-router';
import { ContactSection, FaqSection, PageIntro } from '@/components/portfolio';
import { portfolioMeta } from '@/lib/portfolio-meta';
export const Route = createFileRoute('/contact')({ head: () => portfolioMeta('Book a Query Call — Yash Yadav', 'Start a creative collaboration with Yash Yadav. Book a query call to discuss your content and next project.'), component: ContactPage });
function ContactPage() { return <main><PageIntro eyebrow="Your idea. Our next conversation." title="LET’S TALK STORIES." /><ContactSection /><FaqSection /></main>; }