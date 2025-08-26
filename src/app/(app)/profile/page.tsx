import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Medal, Clapperboard, BookOpen, Clock, Settings } from "lucide-react";
import Image from "next/image";

export default function ProfilePage() {
  const stats = [
    { title: "Watch Time", value: "342d 11h", icon: Clock },
    { title: "Anime Watched", value: "859", icon: Clapperboard },
    { title: "Manga Read", value: "213", icon: BookOpen },
  ];
  const genres = ["Action", "Adventure", "Fantasy", "Sci-Fi", "Shonen", "Isekai", "Cyberpunk"];
  const badges = [
    { name: "Founder", icon: Medal },
    { name: "Season 1 Veteran", icon: Medal },
    { name: "Top Commenter", icon: Medal },
    { name: "Meme Lord", icon: Medal },
  ];

  return (
    <div className="container mx-auto">
      <Card className="overflow-hidden border-primary/20">
        <div className="relative h-48 md:h-64 w-full">
            <Image src="https://picsum.photos/1200/400" alt="Profile Banner" className="object-cover" fill data-ai-hint="anime landscape" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>
        <CardContent className="p-6 pt-0">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 md:-mt-24 relative z-10">
            <Avatar className="h-32 w-32 md:h-48 md:w-48 border-4 border-background ring-4 ring-primary">
              <AvatarImage src="https://picsum.photos/200" data-ai-hint="anime avatar" alt="User Avatar" />
              <AvatarFallback>AF</AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-headline font-bold">AnimeFan_42</h1>
              <p className="text-muted-foreground mt-1">"I came, I saw, I watched anime."</p>
            </div>
            <Button className="rounded-full glow-on-hover"><Settings className="mr-2 h-4 w-4" /> Edit Profile</Button>
          </div>
          
          <Separator className="my-8" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map(stat => (
              <Card key={stat.title} className="bg-card/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <stat.icon className="h-5 w-5 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold font-headline">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-headline font-semibold mb-4">Favorite Genres</h2>
            <div className="flex flex-wrap gap-2">
              {genres.map(genre => <Badge key={genre} className="text-md py-1 px-3 border-accent text-accent">{genre}</Badge>)}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-headline font-semibold mb-4">Badges</h2>
            <div className="flex flex-wrap gap-4">
              {badges.map(badge => (
                <div key={badge.name} className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center border-2 border-primary/50">
                    <badge.icon className="h-8 w-8 text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground">{badge.name}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
