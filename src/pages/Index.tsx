import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Story from '@/components/Story';
import TopGames from '@/components/TopGames';
import FunFacts from '@/components/FunFacts';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Story />
      <TopGames />
      <FunFacts />
      <Gallery />
      <Footer />
    </div>
  );
};

export default Index;
