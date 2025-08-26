import { RecommendationClient } from './recommendation-client';

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-headline font-bold">AI Anime Recommendations</h1>
        <p className="text-muted-foreground mt-2">
          Tell our AI about your favorite anime and what you're looking for.
        </p>
      </div>
      <RecommendationClient />
    </div>
  );
}
