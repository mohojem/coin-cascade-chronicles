import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import fact1 from '@/assets/fact-1.jpg';
import fact2 from '@/assets/fact-2.jpg';

const facts = [
  {
    title: 'Pac-Man Pizza Inspiration',
    fact: 'Pac-Man\'s iconic design was inspired by a pizza with a slice missing.',
    image: fact1,
    details: 'Designer Toru Iwatani wanted to create a game that would appeal to everyone, not just hardcore gamers. The rounded, friendly shape came from looking at a pizza during lunch. This simple inspiration led to one of gaming\'s most recognizable characters.',
  },
  {
    title: 'Space Invaders Coin Shortage',
    fact: 'Space Invaders was so popular in Japan that it caused a national coin shortage.',
    image: fact2,
    details: 'The game\'s 1978 release was so successful that 100-yen coins became scarce across Japan. Arcade operators couldn\'t keep up with demand, and the Bank of Japan had to increase coin production. This unprecedented phenomenon showed gaming\'s cultural impact.',
  },
  {
    title: 'Donkey Kong Name Origin',
    fact: 'Donkey Kong got its name because Nintendo thought "donkey" meant "stupid" in English.',
    image: fact1,
    details: 'Creator Shigeru Miyamoto wanted to convey "stubborn ape" to English speakers. Despite the linguistic confusion, the unusual name became iconic. The mistranslation turned into one of gaming\'s most memorable brand names.',
  },
  {
    title: 'Asteroids Hardware Hack',
    fact: 'Asteroids\' vector graphics were created using modified oscilloscope technology.',
    image: fact2,
    details: 'The game\'s distinctive white-line graphics came from vector display technology originally used in military radar. This allowed for smooth rotation and scaling that raster graphics of the era couldn\'t achieve. The technical innovation became Asteroids\' signature style.',
  },
  {
    title: 'Ms. Pac-Man\'s Origin',
    fact: 'Ms. Pac-Man started as an unauthorized mod called "Crazy Otto."',
    image: fact1,
    details: 'MIT students created an enhancement kit for Pac-Man machines. Namco was so impressed they bought the rights and officially released it as Ms. Pac-Man. The "illegal" modification became more popular than the original with many players.',
  },
];

const FunFacts = () => {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="funfacts" className="py-32 md:py-40 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-6xl md:text-7xl lg:text-9xl font-bitcount text-accent text-center mb-24 leading-tight">
            FUN FACTS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {facts.map((fact, index) => (
            <div
              key={index}
              className={`card-flip h-96 cursor-pointer transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150 + 400}ms` }}
              onClick={() => setFlippedCard(flippedCard === index ? null : index)}
            >
              <div className={`card-flip-inner ${flippedCard === index ? 'rotate-y-180' : ''}`}>
                {/* Front */}
                <Card className="card-flip-front absolute inset-0 overflow-hidden bg-card border-border shadow-card hover:shadow-lift transition-shadow">
                  <div className="h-56 overflow-hidden bg-muted">
                    <img
                      src={fact.image}
                      alt={fact.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bitcount text-accent mb-3 leading-tight">{fact.title}</h3>
                    <p className="text-base font-poppins text-muted-foreground">
                      Click to reveal the fact
                    </p>
                  </div>
                </Card>
                {/* Back */}
                <Card className="card-flip-back absolute inset-0 bg-gradient-card border-border shadow-card flex items-center justify-center p-8">
                  <div className="text-center">
                    <h3 className="text-xl font-bitcount text-accent mb-6">{fact.title}</h3>
                    <p className="text-base font-poppins text-foreground leading-relaxed">
                      {fact.details}
                    </p>
                  </div>
                </Card>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default FunFacts;
