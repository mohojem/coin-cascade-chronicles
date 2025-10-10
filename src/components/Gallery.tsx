import { useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';

const Gallery = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { ref, isVisible } = useScrollReveal();

  const images = [gallery1, gallery2, gallery1, gallery2];

  return (
    <section id="gallery" className="py-32 md:py-40 bg-muted/30">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-6xl md:text-7xl lg:text-9xl font-bitcount text-accent text-center mb-24 leading-tight">
            NOSTALGIA GALLERY
          </h2>
        <div className="relative overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {images.map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[80vw] md:w-[60vw] lg:w-[40vw] snap-center"
              >
                <div className="relative aspect-video overflow-hidden rounded-lg shadow-lift hover:shadow-card transition-shadow duration-300">
                  <img
                    src={image}
                    alt={`Retro arcade gallery ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-muted/30 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-muted/30 to-transparent pointer-events-none" />
        </div>
        <p className="text-center text-lg md:text-xl font-poppins text-muted-foreground mt-8">
          Scroll horizontally to explore more →
        </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
