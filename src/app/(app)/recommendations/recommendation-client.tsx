'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { animeRecommendation, AnimeRecommendationOutput } from '@/ai/flows/anime-recommendation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { BotMessageSquare, Sparkles } from 'lucide-react';

const formSchema = z.object({
  viewingHistory: z.string().min(20, {
    message: 'Please tell us a bit more about what you like (at least 20 characters).',
  }),
});

export function RecommendationClient() {
  const [recommendations, setRecommendations] = useState<AnimeRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      viewingHistory: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations(null);
    setError(null);
    try {
      const result = await animeRecommendation(values);
      setRecommendations(result);
    } catch (e) {
      setError('Sorry, something went wrong. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const LoadingSkeleton = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {Array.from({ length: 3 }).map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/4" />
          </CardHeader>
          <CardContent className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="pt-4">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-full mt-2" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div>
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="viewingHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-headline flex items-center gap-2">
                        <BotMessageSquare className="text-primary" />
                        Your Viewing History & Preferences
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I love shonen anime like Naruto and Jujutsu Kaisen, especially the fight scenes. I also enjoy psychological thrillers like Death Note. Not a big fan of slice-of-life.'"
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="w-full rounded-full glow-on-hover">
                {isLoading ? (
                  'Thinking...'
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" /> Get Recommendations
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && <LoadingSkeleton />}

      {error && (
        <div className="text-center py-8 text-destructive">{error}</div>
      )}

      {recommendations && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {recommendations.recommendations.map((rec) => (
            <Card key={rec.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-primary">{rec.title}</CardTitle>
                <CardDescription>{rec.genre}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <p className="text-sm text-muted-foreground">{rec.description}</p>
                <div className="mt-4 pt-4 border-t border-dashed">
                    <p className="text-xs font-semibold text-accent mb-1">Why you might like it:</p>
                    <p className="text-sm">{rec.reason}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
