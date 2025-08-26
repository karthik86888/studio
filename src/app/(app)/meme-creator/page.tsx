import { MemeCreatorClient } from "./meme-creator-client";

export default function MemeCreatorPage() {
  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8">Meme Creator</h1>
      <MemeCreatorClient />
    </div>
  );
}
