import { Coins, Joystick } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const Story = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="story" className="py-32 md:py-40 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div 
            ref={ref}
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="flex items-center justify-center gap-6 mb-16">
              <Coins className="h-12 w-12 text-primary animate-pulse" />
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bitcount text-accent text-center leading-tight">
                POCKET MONEY DAYS
              </h2>
              <Joystick className="h-12 w-12 text-primary animate-pulse" />
            </div>
            <div className="space-y-12">
              <p className="text-xl md:text-2xl lg:text-3xl font-poppins text-foreground leading-relaxed text-center">
                The sound of coins jingling in your pocket. The fluorescent lights of the arcade hall 
                flickering overhead. The click-clack of joysticks and the symphony of 8-bit melodies 
                filling the air.
              </p>
              <p className="text-xl md:text-2xl lg:text-3xl font-poppins text-foreground leading-relaxed text-center">
                These were the days when <span className="text-primary font-semibold">every quarter mattered</span>, 
                when saving pocket money meant the difference between watching others play and getting your 
                turn at glory.
              </p>
              <p className="text-xl md:text-2xl lg:text-3xl font-poppins text-foreground leading-relaxed text-center">
                We'd pool our coins together, take turns, and cheer each other on. High scores weren't 
                just numbers—they were <span className="text-primary font-semibold">badges of honor</span>, 
                proof that we'd mastered the patterns, learned the secrets, and conquered digital worlds 
                one quarter at a time.
              </p>
              <div className="border-l-4 border-primary pl-8 py-6 my-12 bg-muted/30">
                <p className="text-lg md:text-xl font-poppins text-foreground italic leading-relaxed">
                  "I remember being 9 years old, clutching five quarters in my sweaty palm. That was enough 
                  for five lives in Pac-Man, maybe six if I got lucky with the patterns. Those moments defined 
                  my childhood more than any toy ever could."
                </p>
              </div>
              <p className="text-xl md:text-2xl lg:text-3xl font-poppins text-foreground leading-relaxed text-center">
                This is a celebration of those games. The classics that made us beg our parents for 
                "just one more quarter." The legendary cabinets that ate our allowances but gave us 
                memories that would last a lifetime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
