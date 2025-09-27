'use client';
import { useFavorites } from '@/hooks/use-favorites';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Trash2, FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export function FavoritesPanel() {
  const { favorites, removeFavorite, isLoaded } = useFavorites();

  if (!isLoaded) {
    return (
      <div className="space-y-4 py-4">
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
        <Skeleton className="h-12 w-full rounded-lg" />
      </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-8rem)] pr-4 -mr-6 mt-4">
      {favorites.length > 0 ? (
        <Accordion type="single" collapsible className="w-full space-y-2">
          {favorites.map(fav => (
            <AccordionItem value={fav.id} key={fav.id} className="border rounded-lg bg-card">
              <AccordionTrigger className="px-4 text-sm hover:no-underline">
                <span className="truncate pr-4 text-left font-medium">
                  {fav.prompt.split('\n')[0]}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pt-2 space-y-4">
                <p className="whitespace-pre-wrap font-body text-foreground/80">
                  {fav.prompt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="capitalize">
                      {fav.genre}
                    </Badge>
                    <Badge variant="secondary" className="capitalize">
                      {fav.length}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFavorite(fav.id)}
                    aria-label="Remove from favorites"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground pt-10">
          <FileText className="h-12 w-12 mb-4" />
          <p className="font-semibold">No favorite adventures yet.</p>
          <p className="text-sm">
            Generate an adventure and click the star to save it!
          </p>
        </div>
      )}
    </ScrollArea>
  );
}
