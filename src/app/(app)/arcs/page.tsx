import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Hash } from "lucide-react";
import Image from "next/image";

export default function ArcsPage() {
  const channels = [
    { name: "Jujutsu Kaisen Mania", members: 120500, tags: ["Action", "Shonen", "Supernatural"], image: "https://picsum.photos/400/200?random=1" },
    { name: "One Piece Voyagers", members: 350231, tags: ["Adventure", "Fantasy", "Shonen"], image: "https://picsum.photos/400/200?random=2" },
    { name: "Attack on Titan Garrison", members: 210987, tags: ["Dark Fantasy", "Action", "Post-apocalyptic"], image: "https://picsum.photos/400/200?random=3" },
    { name: "Slice of Life Cafe", members: 45000, tags: ["Slice of Life", "Romance", "Comedy"], image: "https://picsum.photos/400/200?random=4" },
    { name: "Isekai Worldbuilders", members: 89345, tags: ["Isekai", "Fantasy", "Adventure"], image: "https://picsum.photos/400/200?random=5" },
    { name: "Mecha Hangar", members: 32451, tags: ["Mecha", "Sci-Fi", "Action"], image: "https://picsum.photos/400/200?random=6" },
  ];

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8">Arc Channels</h1>
      <div className="mb-8">
        <Input placeholder="Search for an Arc..." className="max-w-sm" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {channels.map((channel) => (
          <Card key={channel.name} className="flex flex-col overflow-hidden group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
             <div className="relative h-40">
                <Image src={channel.image} alt={channel.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint="anime landscape" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
             </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">{channel.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4" />
                {channel.members.toLocaleString()} members
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
              <div className="flex flex-wrap gap-2">
                <Hash className="h-5 w-5 text-accent" />
                {channel.tags.map(tag => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
