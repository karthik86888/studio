import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Plus } from "lucide-react";

export default function TrackerPage() {
  const watching = [
    { title: "Frieren: Beyond Journey's End", progress: 80, current: "Ep 22 / 28", image: "https://picsum.photos/300/450?random=10" },
    { title: "Solo Leveling", progress: 100, current: "Ep 12 / 12", image: "https://picsum.photos/300/450?random=11" },
    { title: "The Apothecary Diaries", progress: 65, current: "Ep 15 / 24", image: "https://picsum.photos/300/450?random=12" },
  ];
  const reading = [
    { title: "Kagurabachi", progress: 40, current: "Ch 12 / ??", image: "https://picsum.photos/300/450?random=13" },
    { title: "Dandadan", progress: 90, current: "Ch 130 / ??", image: "https://picsum.photos/300/450?random=14" },
  ];

  const TrackerList = ({ items }: { items: typeof watching }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {items.map((item) => (
        <Card key={item.title} className="overflow-hidden group">
          <CardContent className="p-0">
            <div className="relative aspect-[2/3]">
              <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" data-ai-hint="anime poster" />
            </div>
            <div className="p-4 space-y-2">
              <h3 className="font-headline font-semibold truncate">{item.title}</h3>
              <Progress value={item.progress} className="h-2" />
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>{item.current}</span>
                <Button variant="outline" size="icon" className="h-7 w-7 rounded-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-4xl font-headline font-bold">My Tracker</h1>
        <Button className="rounded-full glow-on-hover"><Plus className="mr-2 h-4 w-4" /> Add to List</Button>
      </div>

      <Tabs defaultValue="watching" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="watching">Watching</TabsTrigger>
          <TabsTrigger value="reading">Reading</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="watching" className="mt-6">
          <TrackerList items={watching} />
        </TabsContent>
        <TabsContent value="reading" className="mt-6">
          <TrackerList items={reading} />
        </TabsContent>
        <TabsContent value="completed" className="mt-6">
          <div className="text-center py-16 text-muted-foreground">
            <p>You haven't completed any series yet.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
