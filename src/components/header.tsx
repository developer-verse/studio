'use client';
import { Wand2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { FavoritesPanel } from './favorites-panel';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          <Wand2 className="h-7 w-7 text-primary" />
          <h1 className="text-3xl font-headline font-bold text-foreground">
            Adventure Weaver
          </h1>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full">
              <Star className="h-5 w-5 text-primary" />
              <span className="sr-only">Favorite Adventures</span>
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-md">
            <SheetHeader>
              <SheetTitle className="font-headline text-2xl">
                Favorite Adventures
              </SheetTitle>
              <SheetDescription>
                Your collection of saved story prompts.
              </SheetDescription>
            </SheetHeader>
            <FavoritesPanel />
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
