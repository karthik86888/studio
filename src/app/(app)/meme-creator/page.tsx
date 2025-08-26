import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Text, Image as ImageIcon, Sparkles, Download, Wand2 } from "lucide-react";
import Image from "next/image";

export default function MemeCreatorPage() {
  const templates = [
    { name: "Distracted Boyfriend", image: "https://picsum.photos/500/300?random=20" },
    { name: "Drakeposting", image: "https://picsum.photos/500/300?random=21" },
    { name: "Surprised Pikachu", image: "https://picsum.photos/500/300?random=22" },
  ];

  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-headline font-bold mb-8">Meme Creator</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="aspect-video w-full relative overflow-hidden bg-muted speed-lines-bg">
            <Image src="https://picsum.photos/800/450?random=25" alt="Meme Canvas" fill className="object-contain" data-ai-hint="meme background" />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 text-white p-2 rounded-md font-headline text-2xl w-3/4 text-center">
              TOP TEXT
            </div>
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white p-2 rounded-md font-headline text-2xl w-3/4 text-center">
              BOTTOM TEXT
            </div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-headline font-semibold">Controls</h2>
              <div>
                <Label htmlFor="template">Template</Label>
                <Select>
                  <SelectTrigger id="template">
                    <SelectValue placeholder="Choose a template" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map(t => <SelectItem key={t.name} value={t.name}>{t.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
               <div>
                <Label htmlFor="top-text">Top Text</Label>
                <Input id="top-text" placeholder="Enter top text" />
              </div>
               <div>
                <Label htmlFor="bottom-text">Bottom Text</Label>
                <Input id="bottom-text" placeholder="Enter bottom text" />
              </div>
            </CardContent>
          </Card>
          <Card>
             <CardContent className="p-6">
                <h2 className="text-xl font-headline font-semibold mb-4">Tools</h2>
                <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline"><Text className="mr-2 h-4 w-4" /> Text</Button>
                    <Button variant="outline"><ImageIcon className="mr-2 h-4 w-4" /> Image</Button>
                    <Button variant="outline"><Sparkles className="mr-2 h-4 w-4" /> Filters</Button>
                    <Button variant="outline"><Wand2 className="mr-2 h-4 w-4" /> Stickers</Button>
                </div>
            </CardContent>
          </Card>
          <Button size="lg" className="w-full rounded-full glow-on-hover"><Download className="mr-2 h-4 w-4" /> Generate & Download</Button>
        </div>
      </div>
    </div>
  );
}
