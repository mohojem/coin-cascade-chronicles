import { Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-retro-navy text-background py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center max-w-2xl mb-6">
            <p className="text-lg md:text-xl font-poppins text-beige/80 leading-relaxed mb-4">
              Made with love by someone who spent way too many quarters on Galaga.
            </p>
            <p className="text-base font-poppins text-beige/60">
              These games taught me perseverance, pattern recognition, and that you can't pause arcade games—life lessons that stuck.
            </p>
          </div>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a
              href="#"
              className="hover:text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-6 w-6" />
            </a>
          </div>
          <p className="text-sm font-poppins text-center text-beige/60">
            Built with nostalgia and pocket change © {new Date().getFullYear()}
          </p>
          <p className="text-5xl md:text-6xl font-licorice text-primary mt-4">
            — Game Over
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
