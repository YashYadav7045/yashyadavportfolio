import { createFileRoute } from '@tanstack/react-router';
import { WorkSection, ContactSection, PageIntro } from '@/components/portfolio';
import { portfolioMeta } from '@/lib/portfolio-meta';
export const Route = createFileRoute('/work')({ head: () => portfolioMeta('Selected Work — Yash Yadav', 'Explore Yash’s short-form video results, cinematic thumbnail art, and motion design.'), component: WorkPage });
function WorkPage() { return <main><PageIntro eyebrow="A few things I’ve made" title="STORIES THAT STICK." /><WorkSection /><ContactSection /></main>; }