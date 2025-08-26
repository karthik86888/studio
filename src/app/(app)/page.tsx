import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { KawaiiIcon, SenpaiIcon, LolIcon } from "@/components/icons";

export default function HomePage() {
  const posts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    type: ["image", "gif", "video", "art"][i % 4],
    user: `User${i + 1}`,
    avatar: `https://picsum.photos/50?random=${i}`,
    src: `https://picsum.photos/600/800?random=${i}`,
    caption: `This is a cool ${["image", "gif", "video", "fan art"][i % 4]} post! #anime #awesome`,
  }));

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center md:text-left">Home Feed</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <Card key={post.id} className="overflow-hidden group relative border-2 border-transparent hover:border-primary transition-all duration-300">
            <CardContent className="p-0">
              <Image
                src={post.src}
                alt={post.caption}
                width={600}
                height={800}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="anime art"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 w-full">
                <p className="text-white font-semibold truncate">{post.caption}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center -space-x-2">
                     <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-transparent"><KawaiiIcon /></Button>
                     <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-transparent"><SenpaiIcon /></Button>
                     <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 hover:bg-transparent"><LolIcon /></Button>
                  </div>
                  <span className="text-xs text-white/80">1.2k reactions</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
