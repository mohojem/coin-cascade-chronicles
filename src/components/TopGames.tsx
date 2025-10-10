import GameCard from './GameCard';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import game1 from '@/assets/game-1.jpg';
import game2 from '@/assets/game-2.jpg';
import game3 from '@/assets/game-3.jpg';
import game4 from '@/assets/game-4.jpg';
import game5 from '@/assets/game-5.jpg';
import game6 from '@/assets/game-6.jpg';
import game7 from '@/assets/game-7.jpg';
import game8 from '@/assets/game-8.jpg';
import game9 from '@/assets/game-9.jpg';
import game10 from '@/assets/game-10.jpg';

const games = [
  {
    title: 'Pac-Man',
    year: 1980,
    image: game1,
    description: 'The iconic yellow circle that ate dots and changed gaming forever. Wakka-wakka your way through mazes while avoiding colorful ghosts.',
    details: 'Created by Toru Iwatani, Pac-Man became a cultural phenomenon. The game was designed to appeal to everyone, with its non-violent gameplay and iconic character. It introduced power pellets, maze patterns, and the famous "perfect" route that expert players could memorize. Fun fact: Pac-Man\'s design was inspired by a pizza with a slice missing!',
  },
  {
    title: 'Space Invaders',
    year: 1978,
    image: game2,
    description: 'Defend Earth from descending alien forces. Simple yet addictive, this game started the shooter genre.',
    details: 'Tomohiro Nishikado\'s masterpiece revolutionized arcade gaming. The game\'s difficulty increased as you eliminated enemies—the fewer invaders on screen, the faster they moved. This created an incredibly tense endgame scenario. Space Invaders caused a coin shortage in Japan and established high scores as a gaming staple.',
  },
  {
    title: 'Donkey Kong',
    year: 1981,
    image: game3,
    description: 'Jump over barrels and climb ladders to rescue the princess. Nintendo\'s first major hit introduced us to a carpenter named Jumpman (later Mario).',
    details: 'Shigeru Miyamoto\'s first game became Nintendo\'s breakout success. The game featured multiple unique levels, a narrative structure, and character-driven gameplay—all revolutionary for the time. Donkey Kong established Nintendo as a major player and created one of gaming\'s most iconic franchises.',
  },
  {
    title: 'Galaga',
    year: 1981,
    image: game4,
    description: 'An evolution of Space Invaders with intricate attack patterns and the ability to double your firepower.',
    details: 'Galaga refined the space shooter formula with challenging formations, dive-bombing enemies, and the innovative "capture" mechanic where enemies could steal your ship. Skilled players could recover their ship and fight with double firepower. The game\'s patterns could be memorized, leading to legendary high scores.',
  },
  {
    title: 'Frogger',
    year: 1981,
    image: game5,
    description: 'Guide your frog across busy roads and treacherous rivers to reach home safely. Timing is everything!',
    details: 'Konami\'s Frogger combined precise timing with increasing difficulty. Players had to navigate traffic patterns and floating logs while racing against the clock. The game\'s simple concept and escalating challenge made it accessible yet deeply challenging. Its unique gameplay stood out among shooters and maze games.',
  },
  {
    title: 'Ms. Pac-Man',
    year: 1982,
    image: game6,
    description: 'The sequel improved on perfection with new mazes, moving fruit bonuses, and unpredictable ghost AI.',
    details: 'Originally created as an unauthorized modification, Ms. Pac-Man was officially adopted by Namco. It featured four unique mazes, randomized ghost movement (making patterns impossible), and moving bonus fruits. Many players consider it superior to the original, with its added variety and challenge.',
  },
  {
    title: 'Defender',
    year: 1981,
    image: game7,
    description: 'A complex side-scrolling shooter with a radar screen and multiple control buttons. Protect the humanoids!',
    details: 'Eugene Jarvis created one of arcade gaming\'s most challenging titles. With five buttons and a joystick, Defender demanded skill and quick reflexes. Players had to defend humanoids from alien abduction while managing thrust, reverse, and smart bombs. Its complexity scared some players away but rewarded dedication with deep, engaging gameplay.',
  },
  {
    title: 'Centipede',
    year: 1981,
    image: game8,
    description: 'Shoot the segmented centipede before it reaches the bottom. Watch out for spiders, fleas, and mushrooms!',
    details: 'Dona Bailey and Ed Logg created this unique shooter with trackball controls. The centipede splits into multiple segments when hit, creating increasingly complex patterns. The mushroom field added strategy—destroy them for points or keep them as barriers. Centipede\'s accessible controls and colorful graphics attracted a diverse audience.',
  },
  {
    title: 'Asteroids',
    year: 1979,
    image: game9,
    description: 'Blast floating asteroids into smaller pieces in this vector graphics masterpiece. UFOs add extra danger!',
    details: 'Atari\'s Asteroids featured innovative vector graphics and physics-based movement. The game\'s wraparound screen, momentum-based controls, and escalating difficulty created a unique experience. Breaking asteroids into smaller pieces meant each shot could create more obstacles. The game\'s simplicity masked incredible depth.',
  },
  {
    title: 'Tetris',
    year: 1984,
    image: game10,
    description: 'Arrange falling blocks to create complete lines. Simple concept, infinite challenge. The perfect puzzle game.',
    details: 'Alexey Pajitnov\'s masterpiece became the best-selling game of all time. Tetris\'s falling blocks, increasing speed, and satisfying line clears create gaming perfection. The game\'s mathematical elegance and psychological hooks make it endlessly replayable. Studies show Tetris can improve spatial reasoning and even help with PTSD.',
  },
];

const TopGames = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="top10" className="py-32 md:py-40 bg-muted/30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div
          ref={ref}
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-6xl md:text-7xl lg:text-9xl font-bitcount text-accent text-center mb-24 leading-tight">
            TOP 10 GAMES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {games.map((game, index) => (
              <div
                key={game.title}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 100 + 400}ms` }}
              >
                <GameCard {...game} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopGames;
