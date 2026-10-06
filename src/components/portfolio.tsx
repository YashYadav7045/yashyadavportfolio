import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Camera, MessageCircle, Plus, Star, UserRound, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import landscape from '@/assets/landscape.png.asset.json';
import result1 from '@/assets/Screenshot_2026-10-07_035952.png.asset.json';
import result2 from '@/assets/Screenshot_2026-10-07_040001.png.asset.json';
import result3 from '@/assets/Screenshot_2026-10-07_040110.png.asset.json';
import result4 from '@/assets/Screenshot_2026-10-07_040120.png.asset.json';
import thumbnail from '@/assets/Stormy_Lighthouse_Skull_Expedition.png.asset.json';
import animation from '@/assets/animation.mp4.asset.json';
import poster from '@/assets/animation-poster.jpg.asset.json';

export const booking = 'https://cal.com/yash-yadav/query-calls';
export const linkedin = 'https://www.linkedin.com/in/yashyadavae/';
const results = [
  { asset: result1, views: '539K', title: 'The WiFi password meltdown' },
  { asset: result2, views: '272K', title: 'The Facebook Marketplace guest' },
  { asset: result3, views: '265K', title: 'A late payment. A real story.' },
  { asset: result4, views: '928K', title: 'The stove that stayed on' },
];

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function PortfolioChrome() {
  return <>
    <header className="site-header"><Link to="/" className="wordmark">YASH YADAV<span>®</span></Link><a className="linkedin-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a></header>
    <nav className="floating-dock" aria-label="Main navigation">
      <Button asChild variant="ghost" className="dock-link dock-about"><Link to="/about" aria-label="About" title="About"><UserRound /><span>About</span></Link></Button>
      <Button asChild variant="ghost" className="dock-link dock-work"><Link to="/work" aria-label="Work" title="Work"><Camera /><span>Work</span></Link></Button>
      <Button asChild variant="ghost" className="dock-link dock-services"><Link to="/services" aria-label="Services" title="Services"><Star /><span>Services</span></Link></Button>
      <Button asChild variant="ghost" className="dock-link dock-contact"><Link to="/contact" aria-label="Contact" title="Contact"><MessageCircle /><span>Contact</span><i /></Link></Button>
    </nav>
  </>;
}

export function Hero() {
  const bounds = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  return <section className="hero" ref={bounds}>
    <img className="hero-landscape" src={landscape.url} alt="Sunlit green hills beneath a blue sky and white clouds" />
    <div className="hero-shade" />
    <div className="hero-content">
      <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}><span className="initial-avatar">YY</span><div>YASH — CREATIVE PARTNER<small><i /> Available for projects</small></div></motion.div>
      <motion.h1 initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>YASH YADAV<span>CONTENT THAT<br />MAKES PEOPLE<br />LOOK TWICE.</span></motion.h1>
      <motion.div drag dragConstraints={bounds} dragElastic={0.12} whileDrag={{ scale: 1.08 }} className="hero-sticker sticker-edit"><span>✳</span> Video Editing <i /></motion.div>
      <motion.div drag dragConstraints={bounds} dragElastic={0.12} whileDrag={{ scale: 1.08 }} className="hero-sticker sticker-strategy"><span>✦</span> Content Strategy <i /></motion.div>
      <motion.div drag dragConstraints={bounds} dragElastic={0.12} whileDrag={{ scale: 1.08 }} className="hero-sticker sticker-art"><span>✺</span> Thumbnails & 3D <i /></motion.div>
      <p className="hero-subline">VIDEO EDITOR · CONTENT STRATEGIST · PROJECT MANAGER</p>
    </div>
    <a className="scroll-cue" href="#selected-work">Selected work <ArrowDown size={16} /></a>
    <span className="hero-corner">A LITTLE STRATEGY. A LOT OF SOUL.</span>
  </section>;
}

export function SectionTitle({ label, title }: { label: string; title: string }) {
  return <Reveal className="section-heading"><span className="section-label"><i />{label}</span><h2>{title}</h2></Reveal>;
}

export function WorkSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => { if (reduce) setPlaying(false); }, [reduce]);
  useEffect(() => {
    if (selected === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', close); };
  }, [selected]);
  const chosen = selected === null ? null : selected === 4 ? { asset: thumbnail, title: 'Stormy lighthouse expedition' } : results[selected];
  return <section className="work-section content-width" id="selected-work">
    <SectionTitle label="Selected work" title="NOT JUST VISUALS. I MAKE CONTENT COME ALIVE." />
    <Reveal className="work-project">
      <div className="results-stage">{results.map((item, index) => <Button key={item.title} variant="ghost" className="result-image-button" onClick={() => setSelected(index)} aria-label={`View ${item.title}`}><img src={item.asset.url} alt={`${item.title} — ${item.views} views`} /><span className="result-zoom"><ArrowUpRight /></span></Button>)}</div>
      <div className="project-caption"><div><span className="project-kicker">01 / VIDEO EDITING & CONTENT STRATEGY</span><h3>Real stories. Real reach.</h3></div><span className="project-tag">2M+ combined views <ArrowUpRight size={18} /></span></div>
      <div className="work-note"><span className="scribble-star">✳</span><p>Sometimes, it doesn’t need<br /><strong>complex edits to go viral.</strong><small>Just the right story, a strong hook, and an edit that knows when to get out of the way. These results speak for themselves.</small></p></div>
    </Reveal>
    <Reveal className="work-project"><Button variant="ghost" className="thumbnail-stage" onClick={() => setSelected(4)} aria-label="View lighthouse thumbnail"><img src={thumbnail.url} alt="Cinematic expedition thumbnail with an explorer, skull, and stormy lighthouse" /><span className="media-open"><ArrowUpRight /></span></Button><div className="project-caption"><div><span className="project-kicker">02 / THUMBNAIL ART</span><h3>The story starts before the click.</h3></div><span className="project-tag">Thumbnail design <ArrowUpRight size={18} /></span></div></Reveal>
    <Reveal className="work-project"><div className="animation-stage"><video ref={video} src={animation.url} poster={poster.url} autoPlay={!reduce} loop muted playsInline controls aria-label="Motion design animation" /><Button variant="secondary" className="motion-control" onClick={() => { const el = video.current; if (!el) return; if (playing) el.pause(); else void el.play(); setPlaying(!playing); }} aria-label={playing ? 'Pause animation' : 'Play animation'}>{playing ? 'Pause' : 'Play'} <span>{playing ? 'Ⅱ' : '▷'}</span></Button></div><div className="project-caption"><div><span className="project-kicker">03 / MOTION DESIGN</span><h3>A little motion. A whole new feeling.</h3></div><span className="project-tag">Animation <ArrowUpRight size={18} /></span></div></Reveal>
    {chosen && <div className="lightbox" role="dialog" aria-modal="true" aria-label={chosen.title} onClick={() => setSelected(null)}><Button autoFocus variant="secondary" size="icon" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close preview"><X /></Button><img src={chosen.asset.url} alt={chosen.title} onClick={event => event.stopPropagation()} /><p>{chosen.title}</p></div>}
  </section>;
}

export function AboutSection() {
  return <section className="about-section content-width"><SectionTitle label="About me" title="I MAKE STORIES PEOPLE REMEMBER." /><div className="about-grid"><Reveal><p className="large-copy">An editor’s eye.<br />A strategist’s mind.<br /><span>A creator’s curiosity.</span></p></Reveal><Reveal><p className="body-copy">I’m Yash — a video editor, content strategist, and project manager. I bring the story, the edit, and the moving pieces together to make content that feels human and earns attention.</p><p className="body-copy">From scroll-stopping thumbnails to exploring the world of 3D, I’m always finding another way to make an idea come alive.</p><Button asChild className="pill-button"><a href={linkedin} target="_blank" rel="noreferrer">My experience on LinkedIn <ArrowUpRight /></a></Button></Reveal></div><div className="about-facts"><Reveal><strong>2M+</strong><span>Views across selected edits</span></Reveal><Reveal><strong>3</strong><span>Creative disciplines, one vision</span></Reveal><Reveal><strong>100%</strong><span>Story-first approach</span></Reveal></div></section>;
}

const services = [
  ['Video Editing', 'Short-form storytelling, clean cuts, pacing, sound, and a hook worth staying for.'],
  ['Content Strategy', 'Ideas with intention. Content planning, creative direction, and a story built for your audience.'],
  ['Project Management', 'Keeping the brief, the people, and the timeline moving in the same direction.'],
  ['Thumbnail Art', 'Cinematic, curiosity-driven visuals that make the first impression count.'],
  ['3D Exploration', 'A growing creative practice — experimenting with dimension, form, and motion.'],
];
export function ServicesSection() {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="services-section content-width"><SectionTitle label="Services" title="WHERE I CAN HELP YOU." /><div className="service-list">{services.map(([name, description], index) => <Reveal key={name}><Button className="service-row" variant="ghost" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span className="service-number">0{index + 1}</span><span>{name}</span><ArrowUpRight className={open === index ? 'arrow-active' : ''} /></Button>{open === index && <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="service-description">{description}</motion.p>}</Reveal>)}</div></section>;
}

export function ClientsSection() {
  return <section className="clients-section content-width"><SectionTitle label="Clients" title="GOOD PEOPLE. GREAT COLLABORATIONS." /><div className="client-grid">{['Brian Waters', 'Melina Boswell', 'Stacy Olinger'].map((name, i) => <Reveal className={`client-item client-${i}`} key={name}><span className="client-symbol">{['✳', '✺', '✦'][i]}</span><h3>{name}</h3><span>Creative collaboration</span></Reveal>)}</div></section>;
}

const faqs = [
  ['What can we work on together?', 'Video editing, content strategy, project management, and thumbnail design. I’m also exploring 3D and am open to discussing creative experiments.'],
  ['What do you need from me?', 'Your goal, your audience, any footage or assets you have, and a rough timeline. We can shape the rest together on a call.'],
  ['Do you only edit videos?', 'No. I look at the bigger picture — the idea, the hook, the thumbnail, and how the project comes together.'],
  ['How fast can we start?', 'Book a query call so we can discuss your scope and current availability.'],
];
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="faq-section content-width"><SectionTitle label="FAQs" title="BEFORE WE GET STARTED." /><div className="faq-list">{faqs.map(([question, answer], index) => <div key={question}><Button variant="ghost" className="faq-row" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>{question}<Plus className={open === index ? 'faq-open' : ''} /></Button>{open === index && <p className="faq-answer">{answer}</p>}</div>)}</div></section>;
}

export function ContactSection() {
  return <section className="contact-section"><img src={landscape.url} className="contact-landscape" alt="Green hills in the sunshine" /><div className="contact-inner"><span className="section-label">LET’S MAKE SOMETHING GOOD</span><Reveal><h2>LET’S BUILD<br />SOMETHING<br /><em>MEMORABLE.</em></h2></Reveal><p>Have a story? Let’s give it the attention it deserves.</p><Button asChild className="pill-button contact-button"><a href={booking} target="_blank" rel="noreferrer">Let’s chat <ArrowUpRight /></a></Button></div><footer><Link to="/" className="wordmark">YASH YADAV®</Link><span>CREATIVE BY NATURE.</span><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></footer></section>;
}

export function PageIntro({ eyebrow, title }: { eyebrow: string; title: string }) { return <div className="page-intro content-width"><span className="section-label">{eyebrow}</span><h1>{title}</h1></div>; }