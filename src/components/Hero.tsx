import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  const scrollToTop10 = () => {
    const element = document.getElementById('top10');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, hsl(42 53% 92%), hsl(28 100% 50% / 0.8)), url(${heroBg}) center/cover`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-6xl md:text-8xl lg:text-[12rem] font-bitcount text-retro-navy mb-8 animate-fade-in leading-none">
          RETRO<br/>GAMES
        </h1>
        <p className="text-2xl md:text-3xl lg:text-4xl font-poppins text-foreground mb-12 max-w-4xl mx-auto animate-slide-up leading-relaxed">
          Remember saving every coin to play one more level?
        </p>
        <Button
          onClick={scrollToTop10}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-poppins font-semibold px-8 py-6 text-lg shadow-lift hover:shadow-card transition-all duration-300 hover:scale-105"
        >
          Explore the Top 10
          <ChevronDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-primary" />
      </div>
    </section>
  );
};

export default Hero;
