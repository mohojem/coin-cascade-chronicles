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
        <Card className="group cursor-pointer overflow-hidden bg-card border-border hover:shadow-lift transition-all duration-300 hover:-translate-y-2">
          <div className="aspect-video overflow-hidden">
            <img
              src={image}
              alt={`${title} arcade game`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl font-bitcount text-accent">{title}</h3>
              <span className="text-sm font-poppins font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                {year}
              </span>
            </div>
            <p className="text-base font-poppins text-muted-foreground leading-relaxed mb-4">
              {description}
            </p>
            <Button variant="outline" className="w-full font-poppins">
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
