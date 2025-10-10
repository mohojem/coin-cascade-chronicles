import { Coins, Joystick } from 'lucide-react';

const Story = () => {
  return (
    <section id="story" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">
            <Coins className="h-8 w-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bitcount text-accent text-center">
              POCKET MONEY DAYS
            </h2>
            <Joystick className="h-8 w-8 text-primary" />
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg md:text-xl font-poppins text-foreground leading-relaxed text-center mb-6">
              The sound of coins jingling in your pocket. The fluorescent lights of the arcade hall 
              flickering overhead. The click-clack of joysticks and the symphony of 8-bit melodies 
              filling the air. These were the days when every quarter mattered, when saving pocket 
              money meant the difference between watching others play and getting your turn at glory.
            </p>
            <p className="text-lg md:text-xl font-poppins text-foreground leading-relaxed text-center mb-6">
              We'd pool our coins together, take turns, and cheer each other on. High scores weren't 
              just numbers—they were badges of honor, proof that we'd mastered the patterns, learned 
              the secrets, and conquered digital worlds one quarter at a time.
            </p>
            <p className="text-lg md:text-xl font-poppins text-foreground leading-relaxed text-center">
              This is a celebration of those games. The classics that made us beg our parents for 
              "just one more quarter." The legendary cabinets that ate our allowances but gave us 
              memories that would last a lifetime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
