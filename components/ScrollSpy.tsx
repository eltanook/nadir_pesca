'use client';

import { useEffect, useState, ReactNode } from 'react';
import type { NavSection } from '@/types';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { Footer } from '@/components/Footer';

interface ScrollSpyProps {
  children: ReactNode;
}

export function ScrollSpy({ children }: ScrollSpyProps) {
  const [activeSection, setActiveSection] = useState<NavSection>('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections: NavSection[] = ['home', 'about', 'products', 'courses', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: NavSection) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        <section id="home">
          <HeroSection onSectionChange={scrollToSection} />
          {children}
        </section>
      </main>
      <Footer />
    </>
  );
}

