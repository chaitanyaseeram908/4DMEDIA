import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Instagram, Mail, PenTool, Rocket, Shield, Clock, Heart, MessageSquare, MonitorPlay, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';
import { TiltCard } from '@/components/shared/TiltCard';
import { ThumbnailPowerMeter } from '@/components/shared/ThumbnailPowerMeter';
import { FloatingParticles } from '@/components/shared/FloatingParticles';
import { PortfolioGallery } from '@/components/portfolio/PortfolioGallery';
import { BeforeAfterGallery } from '@/components/portfolio/BeforeAfterGallery';
import { useGetSettings, getGetSettingsQueryKey } from '@workspace/api-client-react';
import { openWhatsApp } from '@/lib/whatsapp';
import { openInstagram, INSTAGRAM_URL } from '@/lib/instagram';

const EMAIL = 'chaitanyaseeram908@gmail.com';

function Navbar({ onCTA }: { onCTA: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter interactive cursor-pointer">
          4D <span className="text-gradient-primary">MEDIA</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {[['Services', 'services'], ['Portfolio', 'portfolio'], ['Process', 'process'], ['FAQ', 'faq']].map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors interactive uppercase tracking-wider">
              {label}
            </button>
          ))}
          <Button onClick={onCTA}
            className="bg-foreground text-background hover:bg-primary interactive rounded-full px-6 gap-2">
            <MessageCircle className="w-4 h-4" /> Get Started
          </Button>
        </div>
        <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          <div className="space-y-1.5">
            <span className={`block w-6 h-0.5 bg-foreground transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-foreground transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-foreground transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/98 backdrop-blur-md border-t border-border px-6 py-4 space-y-3">
            {[['Services', 'services'], ['Portfolio', 'portfolio'], ['Process', 'process'], ['FAQ', 'faq'], ['Contact', 'contact']].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-2 font-medium text-foreground/80 hover:text-primary">{label}</button>
            ))}
            <Button onClick={onCTA} className="w-full bg-primary text-white rounded-full mt-2 gap-2">
              <MessageCircle className="w-4 h-4" /> Get Your Thumbnail
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default function Home() {
  const { data: settings } = useGetSettings({ query: { queryKey: getGetSettingsQueryKey() } });

  const taglineOptions = settings?.heroTaglineOptions?.length
    ? settings.heroTaglineOptions
    : ["Turning Ideas Into Scroll-Stopping Thumbnails.", "Your Brand Deserves a Premium Logo.", "Creative Designs That Drive Real Results."];
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTaglineIndex(p => (p + 1) % taglineOptions.length), 4000);
    return () => clearInterval(interval);
  }, [taglineOptions.length]);

  const handleCTA = () => openWhatsApp(settings?.whatsappNumber);
  const emailAddress = EMAIL;

  return (
    <div className="relative bg-background min-h-screen">
      <Navbar onCTA={handleCTA} />

      <main>
        {/* ── Hero ── */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.07),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,hsl(var(--primary)/0.04),transparent_55%)]" />
          <FloatingParticles count={20} />

          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-2 text-sm font-medium mb-8">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Premium Creative Design Agency
              </motion.div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight">
                {settings?.heroHeading || "Designs That"}<br />
                <span className="text-gradient-primary">Get Clicks.</span>
              </h1>

              <div className="h-16 md:h-12 mb-10 overflow-hidden relative max-w-3xl mx-auto">
                <AnimatePresence mode="wait">
                  <motion.p key={taglineIndex}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl md:text-2xl text-muted-foreground absolute inset-x-0">
                    {taglineOptions[taglineIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" onClick={handleCTA}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg interactive group w-full sm:w-auto shadow-lg shadow-primary/25 gap-3 relative overflow-hidden">
                    <MessageCircle className="w-5 h-5" />
                    Get Your Thumbnail
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    <motion.div className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.6) 50%,transparent 100%)', width: '200%' }}
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ repeat: Infinity, duration: 3, ease: 'linear', repeatDelay: 2 }} />
                  </Button>
                </motion.div>
                <Button size="lg" variant="outline"
                  className="rounded-full px-8 py-6 text-lg interactive w-full sm:w-auto hover:bg-foreground hover:text-background"
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Portfolio
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="py-12 border-y border-border/50 bg-muted/20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: parseInt(settings?.statsDesigns || "999"), suffix: "+", label: "Designs Created" },
                { value: parseInt(settings?.statsClients || "19"), suffix: "+", label: "Happy Clients" },
                { value: parseFloat(settings?.statsYears || "1.5"), suffix: "+", label: "Years Exp." },
                { value: parseInt(settings?.statsSatisfaction || "100"), suffix: "%", label: "Satisfaction" },
              ].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="text-4xl font-bold text-primary mb-2">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section id="services" className="py-32">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h2>
              <p className="text-lg text-muted-foreground">Premium design solutions tailored for creators and brands who demand the best.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {[
                { title: "Thumbnail Design", icon: MonitorPlay, desc: "High-CTR thumbnails engineered to grab attention and drive clicks on every video. Bold typography, striking visuals, and proven layout principles that maximize your CTR.", badge: "Most Popular" },
                { title: "Logo Design", icon: PenTool, desc: "Memorable, timeless logos that define your brand identity from day one. Unique marks that look professional across every platform — from YouTube to merchandise.", badge: null },
              ].map((service, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <TiltCard>
                    <div className="bg-white border border-border p-8 rounded-2xl h-full shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 relative overflow-hidden group">
                      {service.badge && (
                        <span className="absolute top-6 right-6 text-xs font-bold bg-primary text-white px-3 py-1 rounded-full">{service.badge}</span>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <service.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                      <button onClick={handleCTA}
                        className="mt-6 text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all interactive">
                        Get Started <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Portfolio ── */}
        <section id="portfolio" className="py-32 bg-foreground text-background">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected Work</h2>
                <p className="text-lg text-muted/70">Thumbnail Designs and Logos for creators and brands across India.</p>
              </motion.div>
              <Button onClick={handleCTA} className="bg-primary hover:bg-primary/90 text-white rounded-full interactive border-0 shrink-0 gap-2">
                <MessageCircle className="w-4 h-4" /> Start Your Project
              </Button>
            </div>
            <PortfolioGallery />
          </div>
        </section>

        {/* ── The 4D MEDIA Difference (Before/After) ── */}
        <section className="py-32 overflow-hidden bg-muted/10">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-20">
              <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">Before & After</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">The 4D MEDIA Difference</h2>
              <p className="text-lg text-muted-foreground">Drag the slider to see exactly how professional design transforms raw footage into scroll-stopping thumbnails.</p>
            </motion.div>
            <BeforeAfterGallery />
          </div>
        </section>

        {/* ── Thumbnail Power Meter ── */}
        <section className="py-32 bg-white">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-medium text-primary uppercase tracking-widest mb-4">Interactive</p>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Thumbnail Power Meter</h2>
              <p className="text-lg text-muted-foreground">Watch a raw photo transform into a click-worthy thumbnail — then see how it scores on our performance metrics.</p>
            </motion.div>
            <ThumbnailPowerMeter />
          </div>
        </section>

        {/* ── Why Choose Us ── */}
        <section id="process" className="py-32 bg-muted/10">
          <div className="container mx-auto px-6">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose 4D MEDIA</h2>
              <p className="text-lg text-muted-foreground">We don't just make pretty pictures. We design visual assets engineered for growth and engagement.</p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Fast Delivery", icon: Clock, desc: "Thumbnails in 12-24 hours, logos in 2-3 days — without ever sacrificing quality." },
                { title: "Premium Quality", icon: Shield, desc: "Pixel-perfect designs that position your brand as an industry leader." },
                { title: "Creative Designs", icon: PenTool, desc: "Unique concepts tailored to your specific audience and growth goals." },
                { title: "Affordable Pricing", icon: Heart, desc: "Agency-level quality at rates that make sense for growing creators." },
                { title: "Unlimited Creativity", icon: Rocket, desc: "Pushing boundaries to make sure you stand out in a crowded feed." },
                { title: "Easy Communication", icon: MessageSquare, desc: "Fast, transparent communication via WhatsApp throughout every project." },
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-32 bg-muted/20">
          <div className="container mx-auto px-6 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Common Questions</h2>
            </motion.div>
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "What is your turnaround time?", a: "For thumbnails, typically 12-24 hours. For logo design, 2-3 business days depending on complexity and revision rounds." },
                { q: "Do you offer revisions?", a: "Yes — we work with you until you're 100% satisfied with the final result." },
                { q: "How do we communicate during the project?", a: "We primarily use WhatsApp for quick updates and iterations — fast, direct, and easy." },
                { q: "What services do you offer?", a: "We specialize in two core services: YouTube Thumbnail Design and Logo Design. Both crafted for maximum visual impact." },
                { q: "What are your prices?", a: "Pricing depends on scope. Message us on WhatsApp or Instagram for a quick custom quote." },
                { q: "How do I get started?", a: "Click 'Get Your Thumbnail' to open WhatsApp with a pre-filled message. Just press Send!" },
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border bg-white rounded-lg mb-4 px-6 shadow-sm">
                  <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors py-6">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)' }}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)' }} />
          </div>
          <FloatingParticles count={12} />

          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-sm font-medium text-primary uppercase tracking-widest mb-6">Let's Work Together</p>
              <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-white">
                Let's Create<br />
                <span className="text-gradient-primary">Something Amazing.</span>
              </h2>
              <p className="text-xl text-white/60 mb-14 max-w-xl mx-auto">
                Reach out on any platform — we're ready to bring your vision to life.
              </p>

              {/* Glassmorphism contact buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 flex-wrap">
                {/* WhatsApp */}
                <motion.button
                  onClick={handleCTA}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="interactive group flex items-center gap-4 px-8 py-5 rounded-2xl border transition-all duration-300 w-full sm:w-auto"
                  style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', borderColor: 'rgba(255,255,255,0.12)' }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 30px rgba(37,211,102,0.25), inset 0 1px 0 rgba(255,255,255,0.1)')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)' }}>
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold text-lg">WhatsApp</p>
                    <p className="text-white/50 text-sm">Message us directly</p>
                  </div>
                </motion.button>

                {/* Instagram */}
                <motion.button
                  onClick={() => openInstagram()}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="interactive group flex items-center gap-4 px-8 py-5 rounded-2xl border transition-all duration-300 w-full sm:w-auto"
                  style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', borderColor: 'rgba(255,255,255,0.12)' }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 30px rgba(225,48,108,0.25), inset 0 1px 0 rgba(255,255,255,0.1)')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}>
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold text-lg">Instagram</p>
                    <p className="text-white/50 text-sm">@4dthumbnails</p>
                  </div>
                </motion.button>

                {/* Email */}
                <motion.a
                  href={`mailto:${emailAddress}`}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="interactive group flex items-center gap-4 px-8 py-5 rounded-2xl border transition-all duration-300 w-full sm:w-auto"
                  style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', borderColor: 'rgba(255,255,255,0.12)' }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 30px rgba(249,115,22,0.25), inset 0 1px 0 rgba(255,255,255,0.1)')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, #f97316, #eab308)' }}>
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold text-lg">Email</p>
                    <p className="text-white/50 text-sm truncate max-w-[180px]">{emailAddress}</p>
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] text-white py-16 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="text-center md:text-left">
              <div className="text-3xl font-bold tracking-tighter mb-2">4D <span className="text-primary">MEDIA</span></div>
              <p className="text-white/40 max-w-sm text-sm">Premium Thumbnail & Logo Design for creators who demand the best.</p>
            </div>
            <div className="flex gap-6 flex-wrap justify-center">
              <button onClick={handleCTA} className="flex items-center gap-2 text-white/50 hover:text-primary transition-colors font-medium text-sm">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </button>
              <button onClick={() => openInstagram()} className="flex items-center gap-2 text-white/50 hover:text-primary transition-colors font-medium text-sm">
                <Instagram className="w-4 h-4" /> Instagram
              </button>
              <a href={`mailto:${emailAddress}`} className="flex items-center gap-2 text-white/50 hover:text-primary transition-colors font-medium text-sm">
                <Mail className="w-4 h-4" /> Email
              </a>
            </div>
          </div>
          <div className="text-center text-xs text-white/20 pt-8 border-t border-white/5">
            © 2025 4D MEDIA. All rights reserved. · 4dmediaportfolio.com
          </div>
        </div>
      </footer>
    </div>
  );
}
