import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { Link } from '@tanstack/react-router';
import Lenis from 'lenis';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Clapperboard, Image, Layers3, ListChecks, Plus, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DockIcon, FollowingEyes, PaperDecor } from '@/components/portfolio-details';
import landscape from '@/assets/landscape.png.asset.json';
import result1 from '@/assets/Screenshot_2026-10-07_035952.png.asset.json';
import result2 from '@/assets/Screenshot_2026-10-07_040001.png.asset.json';
import result3 from '@/assets/Screenshot_2026-10-07_040110.png.asset.json';
import result4 from '@/assets/Screenshot_2026-10-07_040120.png.asset.json';
import thumbnail from '@/assets/danger-thumbnail.png.asset.json';
import animation from '@/assets/animation.mp4.asset.json';
import poster from '@/assets/animation-poster.jpg.asset.json';
import avatar from '@/assets/yash-avatar.png.asset.json';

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

function useScrollBlur() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const root = document.documentElement;
    let last = window.scrollY, lastT = performance.now(), target = 0, blur = 0, frame = 0;
    const tick = () => {
      const now = performance.now(), y = window.scrollY, dt = Math.max(now - lastT, 8);
      const v = Math.abs(y - last) / dt;
      last = y; lastT = now;
      target = Math.min(v * 1.4, 4);
      blur += (target - blur) * (target > blur ? 0.35 : 0.12);
      if (blur < 0.04 && target === 0) { blur = 0; root.style.removeProperty('--scroll-blur'); frame = 0; return; }
      root.style.setProperty('--scroll-blur', `${blur.toFixed(2)}px`);
      frame = requestAnimationFrame(tick);
    };
    const onScroll = () => { if (!frame) { last = window.scrollY; lastT = performance.now(); frame = requestAnimationFrame(tick); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); root.style.removeProperty('--scroll-blur'); };
  }, [reduce]);
}

let lenis: Lenis | null = null;
function goTo(e: MouseEvent, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  history.replaceState(null, '', `#${id}`);
  if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 }); else el.scrollIntoView({ behavior: 'smooth' });
}
function useSmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ lerp: 0.08, wheelMultiplier: 0.9, smoothWheel: true });
    lenis = l;
    let raf = 0;
    const root = document.documentElement;
    let blur = 0;
    const loop = (t: number) => {
      l.raf(t);
      const target = Math.min(Math.abs(l.velocity) * 0.06, 2.5);
      blur += (target - blur) * 0.18;
      if (blur < 0.05) { if (blur !== 0) { blur = 0; root.style.removeProperty('--scroll-blur'); } }
      else root.style.setProperty('--scroll-blur', `${blur.toFixed(2)}px`);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hash = window.location.hash.slice(1);
    if (hash) setTimeout(() => { const el = document.getElementById(hash); if (el) l.scrollTo(el, { offset: -20, immediate: true }); }, 100);
    return () => { cancelAnimationFrame(raf); l.destroy(); lenis = null; root.style.removeProperty('--scroll-blur'); };
  }, [reduce]);
}

export function PortfolioChrome() {
  useSmoothScroll();
  return <>
    <header className="site-header"><Link to="/" className="wordmark">YASH YADAV<span>®</span></Link><a className="linkedin-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a></header>
    <nav className="floating-dock" aria-label="Main navigation">
      {(['about','work','services','contact'] as const).map((id, i) => <Button key={id} asChild variant="ghost" className={`dock-link dock-${id}`}><a href={`/#${id}`} onClick={e => goTo(e, id)} aria-label={id} title={id.charAt(0).toUpperCase()+id.slice(1)}><DockIcon index={i} /><span>{id.charAt(0).toUpperCase()+id.slice(1)}</span></a></Button>)}
    </nav>
    <FollowingEyes cursor />
  </>;
}

export function Hero() {
  const bounds = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  return <section className="hero" ref={bounds}>
    <img className="hero-landscape" src={landscape.url} alt="Sunlit green hills beneath a blue sky and white clouds" />
    <div className="hero-shade" />
    <div className="hero-content">
      <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}><img className="initial-avatar" src={avatar.url} alt="Yash Yadav" /><div>YASH — CREATIVE PARTNER<small><i /> Available for projects</small></div></motion.div>
      <motion.h1 initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}>YASH YADAV<span>CONTENT THAT<br />MAKES PEOPLE<br />LOOK TWICE.</span></motion.h1>
      <motion.div drag dragConstraints={bounds} dragElastic={0.12} whileDrag={{ scale: 1.08 }} className="hero-sticker sticker-edit"><span>✳</span> Video Editing <i /></motion.div>
      <motion.div drag dragConstraints={bounds} dragElastic={0.12} whileDrag={{ scale: 1.08 }} className="hero-sticker sticker-strategy"><span>✦</span> Content Strategy <i /></motion.div>
      <motion.div drag dragConstraints={bounds} dragElastic={0.12} whileDrag={{ scale: 1.08 }} className="hero-sticker sticker-art"><span>✺</span> Thumbnails & 3D <i /></motion.div>
      <p className="hero-subline">VIDEO EDITOR · CONTENT STRATEGIST · PROJECT MANAGER</p>
    </div>
    <a className="scroll-cue" href="#work">Selected work <ArrowDown size={16} /></a>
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
  const chosen = selected === null ? null : selected === 4 ? { asset: thumbnail, title: 'Danger island thumbnail' } : results[selected];
  return <section className="work-section content-width" id="work">
    <SectionTitle label="Selected work" title="NOT JUST VISUALS. I MAKE CONTENT COME ALIVE." />
    <Reveal className="work-project">
      <div className="results-stage">{results.map((item, index) => <div key={item.title} className="result-image-button"><img src={item.asset.url} alt={`${item.title} — ${item.views} views`} /></div>)}</div>
      <div className="project-caption"><div><span className="project-kicker">01 / VIDEO EDITING & CONTENT STRATEGY</span><h3>Real stories. Real reach.</h3></div><span className="project-tag">2M+ combined views <ArrowUpRight size={18} /></span></div>
      <div className="work-note"><span className="scribble-star">✳</span><p>Sometimes, it doesn’t need<br /><strong>complex edits to go viral.</strong><small>Just the right story, a strong hook, and an edit that knows when to get out of the way. These results speak for themselves.</small></p></div>
    </Reveal>
    <Reveal className="work-project"><Button variant="ghost" className="thumbnail-stage" onClick={() => setSelected(4)} aria-label="View danger island thumbnail"><img src={thumbnail.url} alt="Snorkeler looking shocked in the ocean beside an island with a Danger label" /><span className="media-open"><ArrowUpRight /></span></Button><div className="project-caption"><div><span className="project-kicker">02 / THUMBNAIL ART</span><h3>The story starts before the click.</h3></div><span className="project-tag">Thumbnail design <ArrowUpRight size={18} /></span></div></Reveal>
    <Reveal className="work-project"><div className="animation-stage"><video ref={video} src={animation.url} poster={poster.url} autoPlay={!reduce} loop muted playsInline aria-label="Motion design animation" /><Button variant="secondary" className="motion-control" onClick={() => { const el = video.current; if (!el) return; if (playing) el.pause(); else void el.play(); setPlaying(!playing); }} aria-label={playing ? 'Pause animation' : 'Play animation'}>{playing ? 'Pause' : 'Play'} <span>{playing ? 'Ⅱ' : '▷'}</span></Button></div><div className="project-caption"><div><span className="project-kicker">03 / MOTION DESIGN</span><h3>A little motion. A whole new feeling.</h3></div><span className="project-tag">Animation <ArrowUpRight size={18} /></span></div></Reveal>
    {chosen && <div className="lightbox" role="dialog" aria-modal="true" aria-label={chosen.title} onClick={() => setSelected(null)}><Button autoFocus variant="secondary" size="icon" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close preview"><X /></Button><img src={chosen.asset.url} alt={chosen.title} onClick={event => event.stopPropagation()} /><p>{chosen.title}</p></div>}
  </section>;
}

export function AboutSection() {
  return <section className="about-section content-width" id="about"><SectionTitle label="About me" title="I MAKE STORIES PEOPLE REMEMBER." /><div className="about-grid"><Reveal><p className="large-copy">An editor’s eye.<br />A strategist’s mind.<br /><span>A creator’s curiosity.</span></p></Reveal><Reveal><p className="body-copy">I’m Yash — a video editor, content strategist, and project manager. I bring the story, the edit, and the moving pieces together to make content that feels human and earns attention.</p><p className="body-copy">From scroll-stopping thumbnails to exploring the world of 3D, I’m always finding another way to make an idea come alive.</p><Button asChild className="pill-button"><a href={linkedin} target="_blank" rel="noreferrer">My experience on LinkedIn <ArrowUpRight /></a></Button></Reveal></div><div className="about-facts"><Reveal><strong>2M+</strong><span>Views across selected edits</span></Reveal><Reveal><strong>5</strong><span>Creative skills, one vision</span></Reveal><Reveal><strong>100%</strong><span>Story-first approach</span></Reveal></div></section>;
}

const services = [
  ['Video Editing', 'Short-form storytelling, clean cuts, pacing, sound, and a hook worth staying for.'],
  ['Content Strategy', 'Ideas with intention. Content planning, creative direction, and a story built for your audience.'],
  ['Project Management', 'Keeping the brief, the people, and the timeline moving in the same direction.'],
  ['Thumbnail Art', 'Cinematic, curiosity-driven visuals that make the first impression count.'],
  ['3D Exploration', 'A growing creative practice — experimenting with dimension, form, and motion.'],
];
export function ServicesSection() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const icons = [Clapperboard, Sparkles, ListChecks, Image, Layers3];
  return <section className="services-section paper-section" id="services"><PaperDecor /><div className="content-width"><SectionTitle label="Services" title="WHERE I CAN HELP YOU" /><div className="service-list">{services.map(([name, description], index) => { const Icon = icons[index]; return <Reveal key={name} className={`service-item service-${index}`}><Button className="service-row" variant="ghost" aria-expanded={open === index} aria-controls={`service-detail-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{name}</span><span className="service-icon">{Icon && <Icon />}</span></Button><AnimatePresence initial={false}>{open === index && <motion.div id={`service-detail-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }} className="service-detail"><p className="service-description">{description}</p></motion.div>}</AnimatePresence></Reveal>; })}</div></div></section>;
}

const reviews = ['Yash turned raw footage into a story people actually finished watching. Fast, sharp, and easy to work with.', 'Our hooks got stronger and our views followed. He thinks like a strategist, not just an editor.', 'Organised, creative, and always one step ahead of the timeline. A true creative partner.'];
export function ClientsSection() {
  return <section className="clients-section paper-section"><PaperDecor /><div className="content-width"><SectionTitle label="Collaborations" title="GOOD PEOPLE. GREAT COLLABORATIONS." /><div className="client-grid">{['Brian Waters', 'Melina Boswell', 'Stacy Olinger'].map((name, i) => <Reveal className={`client-item client-${i}`} key={name}><span className="card-pin" aria-hidden="true" /><div className="client-person"><span className="client-avatar">{name.split(' ').map(word => word[0]).join('')}</span><div><h3>{name}</h3><span>Creative collaboration</span></div></div><span className="client-symbol" aria-hidden="true">{['✳', '✺', '✦'][i]}</span><p className="client-card-label client-review">“{reviews[i]}”</p><span className="client-stars" aria-label="5 out of 5 stars">★★★★★</span><a href={linkedin} target="_blank" rel="noreferrer" className="client-profile-link">Yash’s creative experience <ArrowUpRight size={15} /></a><span className="card-fold" aria-hidden="true" /></Reveal>)}</div></div></section>;
}

export function ExperienceSection() {
  return <section className="experience-section content-width"><SectionTitle label="Experience" title="WHERE I’VE WORKED." /><div className="experience-list"><Reveal className="experience-row"><div><h3>COO <span>Kliq</span></h3><p>Chief Operating Officer at KLIQ Media</p><span className="experience-meta">Aug 2026 — Present · Part-time</span><span className="experience-meta">Mumbai, Maharashtra, India · Remote</span><span className="experience-skill">Operations Management · Management</span></div></Reveal><Reveal className="experience-row"><div><h3>Video Editor <span>One Million Media</span></h3><p>Video Editor at One Million Media</p><span className="experience-meta">Apr 2025 — Present · Part-time</span><span className="experience-meta">California, United States · Remote</span><span className="experience-skill">Video Editing</span></div></Reveal></div><Button asChild variant="ghost" className="experience-link"><a href={linkedin} target="_blank" rel="noreferrer">View on LinkedIn <ArrowUpRight size={17} /></a></Button></section>;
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
  const bounds = useRef<HTMLDivElement>(null);
  return <section className="contact-section" id="contact"><div className="contact-pattern" aria-hidden="true">LET’S WORK TOGETHER · LET’S WORK TOGETHER · LET’S WORK TOGETHER</div><div className="contact-panel" ref={bounds}><img src={landscape.url} className="contact-landscape" alt="Green hills in the sunshine" /><div className="contact-socials"><Button asChild variant="secondary" size="icon"><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><span className="social-in">in</span></a></Button><Button asChild variant="secondary" size="icon"><a href={booking} target="_blank" rel="noreferrer" aria-label="Book a call" title="Book a call"><BriefcaseBusiness size={17} /></a></Button></div><p className="contact-topline">— Have an idea?<br />Let’s turn it into a story<br />worth remembering.</p><div className="contact-inner"><Reveal><h2>LET’S BUILD<br />SOMETHING<br /><em>MEMORABLE.</em></h2></Reveal><motion.div drag dragConstraints={bounds} className="hero-sticker contact-sticker-edit"><span>✳</span> Video Editing</motion.div><motion.div drag dragConstraints={bounds} className="hero-sticker contact-sticker-art"><span>✦</span> Thumbnail Art</motion.div><motion.div drag dragConstraints={bounds} className="hero-sticker contact-sticker-3d"><span>✺</span> 3D Exploration</motion.div></div><Button asChild className="contact-button"><a href={booking} target="_blank" rel="noreferrer">Let’s chat <ArrowUpRight /></a></Button></div><footer><Link to="/" className="wordmark">YASH YADAV®</Link><span>CREATIVE BY NATURE.</span><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></footer></section>;
}

export function PageIntro({ eyebrow, title }: { eyebrow: string; title: string }) { return <div className="page-intro content-width"><span className="section-label">{eyebrow}</span><h1>{title}</h1></div>; }