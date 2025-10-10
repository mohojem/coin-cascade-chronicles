import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface GameCardProps {
  title: string;
  year: number;
  description: string;
  image: string;
  details: string;
}

const GameCard = ({ title, year, description, image, details }: GameCardProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group cursor-pointer overflow-hidden bg-card border-border hover:shadow-lift transition-all duration-500 hover:-translate-y-3">
          <div className="aspect-video overflow-hidden bg-muted">
            <img
              src={image}
              alt={`${title} arcade game`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <CardContent className="p-8">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-3xl md:text-4xl font-bitcount text-accent leading-tight">{title}</h3>
              <span className="text-sm font-poppins font-bold text-primary bg-primary/10 px-4 py-2 rounded-full whitespace-nowrap ml-4">
                {year}
              </span>
            </div>
            <p className="text-lg font-poppins text-muted-foreground leading-relaxed mb-6">
              {description}
            </p>
            <Button variant="outline" className="w-full font-poppins text-base py-6">
              Read More
            </Button>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bitcount text-accent">{title} ({year})</DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <img
            src={image}
            alt={`${title} arcade game`}
            className="w-full aspect-video object-cover rounded-lg mb-4"
          />
          <p className="text-base font-poppins text-foreground leading-relaxed">
            {details}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GameCard;
