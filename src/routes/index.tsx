import { createFileRoute } from "@tanstack/react-router";
import { Hero, WorkSection, AboutSection, ExperienceSection, ServicesSection, ClientsSection, FaqSection, ContactSection } from '@/components/portfolio';
import { portfolioMeta } from '@/lib/portfolio-meta';
export const Route = createFileRoute("/")({
  head: () => portfolioMeta('Yash Yadav — Video Editor & Creative Partner', 'Story-first video editing, content strategy, project management, thumbnail art, and motion by Yash Yadav.'),
  component: Index,
});
function Index() {
  return <main><Hero /><WorkSection /><AboutSection /><ExperienceSection /><ServicesSection /><ClientsSection /><FaqSection /><ContactSection /></main>;
}
