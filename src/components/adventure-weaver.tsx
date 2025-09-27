'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Header } from '@/components/header';
import { GeneratorForm } from '@/components/generator-form';
import { AdventureDisplay } from '@/components/adventure-display';
import type { Adventure } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AdventureWeaver() {
  const [adventure, setAdventure] = useState<Adventure | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const heroImage = PlaceHolderImages[0];

  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {heroImage && (
            <div className="relative w-full h-48 md:h-64 my-8 rounded-xl overflow-hidden shadow-lg">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8">
          <div className="md:col-span-4 lg:col-span-4">
            <GeneratorForm
              setAdventure={setAdventure}
              setIsLoading={setIsLoading}
              setError={setError}
              isGenerating={isLoading}
            />
          </div>
          <div className="md:col-span-8 lg:col-span-8">
            <AdventureDisplay
              adventure={adventure}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
