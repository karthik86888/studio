
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Hash, ShieldAlert } from "lucide-react";
import Image from "next/image";
import { getChannels } from "@/services/channels";

export default async function ArcsPage() {
  const channels = await getChannels();

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8">Arc Channels</h1>
      <div className="mb-8">
        <Input placeholder="Search for an Arc..." className="max-w-sm" />
      </div>
      {channels && channels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((channel) => (
            <Card key={channel.id} className="flex flex-col overflow-hidden group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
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
      ) : (
        <Card className="col-span-full flex flex-col items-center justify-center p-12 bg-muted/30 border-dashed">
            <ShieldAlert className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold text-muted-foreground">No Channels Found</h2>
            <p className="mt-2 text-sm text-center text-muted-foreground">
              It looks like there are no arc channels available right now. <br />
              Please make sure you have run the database seeding script.
            </p>
        </Card>
      )}
    </div>
  );
}
