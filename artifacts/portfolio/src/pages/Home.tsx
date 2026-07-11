import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle2, ChevronRight, LayoutGrid, Image as ImageIcon, MessageSquare, MonitorPlay, Zap, PenTool, Rocket, Shield, Clock, Heart, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

import { AnimatedCounter } from '@/components/shared/AnimatedCounter';
import { TiltCard } from '@/components/shared/TiltCard';
import { LeadFormModal } from '@/components/shared/LeadFormModal';
import { PortfolioGallery } from '@/components/portfolio/PortfolioGallery';
import { BeforeAfterSlider } from '@/components/portfolio/BeforeAfterSlider';
import { useGetSettings, getGetSettingsQueryKey } from '@workspace/api-client-react';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter interactive cursor-pointer">
          4D <span className="text-gradient-primary">MEDIA</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Portfolio', 'Process', 'FAQ'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors interactive uppercase tracking-wider"
            >
              {item}
            </button>
          ))}
          <Button onClick={() => scrollTo('contact')} className="bg-foreground text-background hover:bg-primary interactive rounded-full px-6">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const { data: settings } = useGetSettings({ query: { queryKey: getGetSettingsQueryKey() }});

  const taglineOptions = settings?.heroTaglineOptions || ["Turning Ideas Into Scroll-Stopping Designs.", "Your Brand Deserves Better Graphics.", "Creative Designs That Drive Results."];
  const [taglineIndex, setTaglineIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex(prev => (prev + 1) % taglineOptions.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [taglineOptions.length]);

  return (
    <div className="relative bg-background min-h-screen">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.05),transparent_50%)]" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 leading-tight">
                {settings?.heroHeading || "Designs That"}<br />
                <span className="text-gradient-primary">Get Clicks.</span>
              </h1>
              
              <div className="h-20 md:h-12 mb-10 overflow-hidden relative max-w-3xl mx-auto">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={taglineIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl md:text-2xl text-muted-foreground absolute inset-x-0"
                  >
                    {taglineOptions[taglineIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" onClick={() => setModalOpen(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg interactive group w-full sm:w-auto shadow-lg shadow-primary/25">
                  Get a Thumbnail
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg interactive w-full sm:w-auto hover:bg-foreground hover:text-background" onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}>
                  View Portfolio
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y border-border/50 bg-muted/20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter end={parseInt(settings?.statsDesigns || "999")} suffix="+" />
                </div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Designs Created</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter end={parseInt(settings?.statsClients || "19")} suffix="+" />
                </div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter end={parseFloat(settings?.statsYears || "1.5")} suffix="+" duration={1.5} />
                </div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Years Exp.</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">
                  <AnimatedCounter end={parseInt(settings?.statsSatisfaction || "100")} suffix="%" />
                </div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-32">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h2>
              <p className="text-lg text-muted-foreground">Premium design solutions tailored for creators and brands who demand the best.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Thumbnail Design", icon: MonitorPlay, desc: "High-CTR YouTube thumbnails that grab attention instantly." },
                { title: "Social Media Graphics", icon: LayoutGrid, desc: "Cohesive, engaging posts for Instagram, Twitter, and LinkedIn." },
                { title: "Banner Design", icon: ImageIcon, desc: "Professional channel banners and ad creatives." },
                { title: "Logo Design", icon: PenTool, desc: "Memorable marks that define your brand identity." },
                { title: "Branding Graphics", icon: Zap, desc: "Full visual packages for a consistent brand presence." },
                { title: "Poster Design", icon: ImageIcon, desc: "Striking posters for events, promotions, and merchandise." }
              ].map((service, i) => (
                <TiltCard key={i}>
                  <div className="bg-white border border-border p-8 rounded-2xl h-full shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                      <service.icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="py-32 bg-foreground text-background">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected Work</h2>
                <p className="text-lg text-muted/70">A showcase of our recent projects. Results speak louder than words.</p>
              </div>
              <Button onClick={() => setModalOpen(true)} className="bg-primary hover:bg-primary/90 text-white rounded-full interactive border-0">
                Start Your Project
              </Button>
            </div>
            
            <PortfolioGallery />
          </div>
        </section>

        {/* Transformation Section */}
        <section className="py-32 overflow-hidden bg-muted/10">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">The Difference</h2>
              <p className="text-lg text-muted-foreground">See how premium design transforms basic concepts into scroll-stopping visuals.</p>
            </div>
            <div className="max-w-4xl mx-auto">
              <BeforeAfterSlider 
                beforeImage="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop" 
                afterImage="https://images.unsplash.com/photo-1618005191251-404391694fcc?q=80&w=2000&auto=format&fit=crop" 
              />
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="process" className="py-32 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose 4D MEDIA</h2>
              <p className="text-lg text-muted-foreground">We don't just make pretty pictures. We design visual assets engineered for growth and engagement.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Fast Delivery", icon: Clock, desc: "Quick turnarounds without sacrificing quality. Because your content schedule matters." },
                { title: "Premium Quality", icon: Shield, desc: "Pixel-perfect designs that position your brand as an industry leader." },
                { title: "Creative Designs", icon: PenTool, desc: "Unique concepts tailored to your specific audience and goals." },
                { title: "Affordable Pricing", icon: Heart, desc: "Agency-level quality at rates that make sense for growing creators." },
                { title: "Unlimited Creativity", icon: Rocket, desc: "Pushing boundaries to make sure you stand out in a crowded feed." },
                { title: "Easy Communication", icon: MessageSquare, desc: "Direct, transparent communication throughout the entire process." }
              ].map((feature, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-32 bg-muted/20">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Common Questions</h2>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "What is your turnaround time?", a: "For standard thumbnails and social graphics, typically 24-48 hours. Larger branding projects take 1-2 weeks." },
                { q: "Do you offer revisions?", a: "Yes, we offer unlimited revisions within reason to ensure you are 100% satisfied with the final result." },
                { q: "How do we communicate during the project?", a: "We primarily use email or Discord/WhatsApp for quick iterations, whichever you prefer." },
                { q: "What are your prices?", a: "Pricing depends on the scope of the project. A single premium thumbnail starts at competitive market rates. Contact us for a custom quote." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border bg-white rounded-lg mb-4 px-6 shadow-sm">
                  <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors py-6">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-32 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2),transparent_70%)]" />
          <div className="container mx-auto px-6 text-center relative z-10 text-white">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Let's Create<br/>Something Amazing.</h2>
            <Button size="lg" onClick={() => setModalOpen(true)} className="bg-white text-primary hover:bg-gray-100 rounded-full px-10 py-8 text-xl font-bold interactive shadow-2xl">
              Get a Thumbnail
            </Button>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-16 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="text-center md:text-left">
               <div className="text-3xl font-bold tracking-tighter mb-2">4D <span className="text-primary">MEDIA</span></div>
               <p className="text-muted/60 max-w-sm">Premium creative design agency making scroll-stopping visual content.</p>
            </div>
            <div className="flex gap-6">
              {['Instagram', 'YouTube', 'WhatsApp', 'Email'].map(link => (
                <a key={link} href="#" className="text-muted/80 hover:text-primary transition-colors font-medium">
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div className="text-center text-sm text-muted/40 pt-8 border-t border-white/10">
            © 2025 4D MEDIA. All rights reserved.
          </div>
        </div>
      </footer>

      <LeadFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
