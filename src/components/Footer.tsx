import { Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-retro-navy text-background py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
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
          <p className="text-sm font-poppins text-center">
            Built with nostalgia and pocket change © {new Date().getFullYear()}
          </p>
          <p className="text-3xl md:text-4xl font-licorice text-primary">
            — Retro Games
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
