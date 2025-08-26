'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Text,
  ImageIcon,
  Sparkles,
  Download,
  Wand2,
  Loader2,
} from 'lucide-react';
import Image from 'next/image';
import {
  memeGenerator,
  MemeGeneratorOutput,
} from '@/ai/flows/meme-generator';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  topText: z.string().min(1, 'Top text is required.'),
  bottomText: z.string().min(1, 'Bottom text is required.'),
  template: z.string({ required_error: 'Please select a template.' }),
});

const templates = [
  {
    name: 'Distracted Boyfriend',
    image: 'https://imgflip.com/s/meme/Distracted-Boyfriend.jpg',
  },
  { name: 'Drakeposting', image: 'https://imgflip.com/s/meme/Drake-Hotline-Bling.jpg' },
  { name: 'Surprised Pikachu', image: 'https://imgflip.com/s/meme/Surprised-Pikachu.jpg' },
  { name: "One Does Not Simply", image: "https://imgflip.com/s/meme/One-Does-Not-Simply.jpg"},
  { name: "Two Buttons", image: "https://imgflip.com/s/meme/Two-Buttons.jpg"},
  { name: "Change My Mind", image: "https://imgflip.com/s/meme/Change-My-Mind.jpg"},
];

export function MemeCreatorClient() {
  const { toast } = useToast();
  const [memeResult, setMemeResult] = useState<MemeGeneratorOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTemplateImage, setSelectedTemplateImage] = useState(templates[0].image);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      topText: '',
      bottomText: '',
      template: templates[0].name,
    },
  });

  const { watch, setValue } = form;
  const topText = watch('topText');
  const bottomText = watch('bottomText');
  const templateName = watch('template');

  const handleTemplateChange = (value: string) => {
    const template = templates.find((t) => t.name === value);
    if (template) {
      setSelectedTemplateImage(template.image);
      setValue('template', value);
      setMemeResult(null);
    }
  };
  
  const handleDownload = () => {
    if (memeResult) {
      const link = document.createElement('a');
      link.href = memeResult.memeDataUri;
      link.download = 'meme.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setMemeResult(null);

    const template = templates.find((t) => t.name === values.template);
    if (!template) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Selected template not found.',
      });
      setIsLoading(false);
      return;
    }

    try {
      const result = await memeGenerator({
        ...values,
        imageUrl: template.image,
      });
      setMemeResult(result);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Meme Generation Failed',
        description: 'Sorry, something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="aspect-video w-full relative overflow-hidden bg-muted flex items-center justify-center">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 z-20">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
              <p className="text-white mt-4 font-headline">Generating your meme...</p>
            </div>
          )}
          <div className="relative w-full h-full">
             <Image
                src={memeResult?.memeDataUri || selectedTemplateImage}
                alt="Meme Canvas"
                fill
                className="object-contain"
                unoptimized // Required for external images and data uris
              />
              {!memeResult && (
                <>
                 <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 text-white p-2 rounded-md font-headline text-2xl w-3/4 text-center break-words">
                    {topText || 'TOP TEXT'}
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white p-2 rounded-md font-headline text-2xl w-3/4 text-center break-words">
                    {bottomText || 'BOTTOM TEXT'}
                  </div>
                </>
              )}
          </div>
        </Card>
      </div>
      <div className="space-y-6">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-headline font-semibold">Controls</h2>
              <div>
                <Label htmlFor="template">Template</Label>
                <Select
                  onValueChange={handleTemplateChange}
                  defaultValue={templateName}
                >
                  <SelectTrigger id="template">
                    <SelectValue placeholder="Choose a template" />
                  </SelectTrigger>
                  <SelectContent>
                    {templates.map((t) => (
                      <SelectItem key={t.name} value={t.name}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="top-text">Top Text</Label>
                <Input
                  id="top-text"
                  placeholder="Enter top text"
                  {...form.register('topText')}
                />
              </div>
              <div>
                <Label htmlFor="bottom-text">Bottom Text</Label>
                <Input
                  id="bottom-text"
                  placeholder="Enter bottom text"
                  {...form.register('bottomText')}
                />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-headline font-semibold mb-4">Tools</h2>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" disabled>
                  <Text className="mr-2 h-4 w-4" /> Text
                </Button>
                <Button variant="outline" disabled>
                  <ImageIcon className="mr-2 h-4 w-4" /> Image
                </Button>
                <Button variant="outline" disabled>
                  <Sparkles className="mr-2 h-4 w-4" /> Filters
                </Button>
                <Button variant="outline" disabled>
                  <Wand2 className="mr-2 h-4 w-4" /> Stickers
                </Button>
              </div>
            </CardContent>
          </Card>
          <Button
            size="lg"
            className="w-full rounded-full glow-on-hover"
            type={memeResult ? 'button' : 'submit'}
            onClick={memeResult ? handleDownload : undefined}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
              </>
            ) : memeResult ? (
              <>
                <Download className="mr-2 h-4 w-4" /> Download Meme
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" /> Generate Meme
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
