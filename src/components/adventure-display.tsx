'use client';

import type { Adventure } from '@/lib/types';
import { useFavorites } from '@/hooks/use-favorites';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Star, Share2, ServerCrash } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

type AdventureDisplayProps = {
  adventure: Adventure | null;
  isLoading: boolean;
  error: string | null;
};

export function AdventureDisplay({ adventure, isLoading, error }: AdventureDisplayProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { toast } = useToast();

  const isCurrentlyFavorite = isFavorite(adventure?.id);

  const handleFavoriteClick = () => {
    if (!adventure) return;
    if (isCurrentlyFavorite) {
      removeFavorite(adventure.id);
      toast({ description: 'Removed from favorites.' });
    } else {
      addFavorite(adventure);
      toast({ description: 'Added to favorites!' });
    }
  };

  const handleShare = async () => {
    if (!adventure) return;
    const shareData = {
      title: 'Adventure Weaver Prompt',
      text: `Check out this adventure prompt I generated with Adventure Weaver:\n\n${adventure.prompt}`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.text);
        toast({ description: 'Adventure prompt copied to clipboard!' });
      }
    } catch (err) {
      console.error('Share failed:', err);
      toast({
        title: 'Could not share',
        description: 'Your browser may not support this feature.',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-5/6" />
        </CardContent>
        <CardFooter className="gap-2">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
        </CardFooter>
      </Card>
    );
  }

  if (error) {
    return (
        <Card className="flex flex-col items-center justify-center text-center p-8 border-destructive/50 bg-destructive/10">
            <ServerCrash className="h-12 w-12 text-destructive mb-4" />
            <CardTitle className="text-destructive font-headline">Generation Failed</CardTitle>
            <CardDescription className="text-destructive/80 mt-2">{error}</CardDescription>
        </Card>
    );
  }

  if (!adventure) {
    return (
      <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed border-border">
        <div className="text-center">
          <h3 className="text-xl font-headline text-muted-foreground">Your Adventure Awaits...</h3>
          <p className="text-muted-foreground">Fill out the form to generate a new prompt.</p>
        </div>
      </div>
    );
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your New Adventure</CardTitle>
        <div className="flex gap-2 pt-2">
            <Badge variant="outline" className="capitalize">{adventure.genre}</Badge>
            <Badge variant="outline" className="capitalize">{adventure.length}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="whitespace-pre-wrap font-body text-lg leading-relaxed">{adventure.prompt}</p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" onClick={handleShare}>
          <Share2 className="mr-2 h-4 w-4" /> Share
        </Button>
        <Button variant="outline" onClick={handleFavoriteClick}>
          <Star className={cn('mr-2 h-4 w-4', isCurrentlyFavorite && 'fill-primary text-primary')} />
          {isCurrentlyFavorite ? 'Favorited' : 'Favorite'}
        </Button>
      </CardFooter>
    </Card>
  );
}
