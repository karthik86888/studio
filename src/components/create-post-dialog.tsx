
'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { createPost, uploadImage } from '@/services/posts';
import { useAuth } from '@/hooks/use-auth';
import { Loader2, Plus, UploadCloud, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const formSchema = z.object({
  caption: z.string().min(1, 'Caption is required.').max(280, 'Caption is too long.'),
  imageFile: z.instanceof(File).optional(),
  imageUrl: z.string().url('Please enter a valid image URL.').optional().or(z.literal('')),
}).refine(data => data.imageUrl || data.imageFile, {
    message: "An image URL or an uploaded file is required.",
    path: ["imageFile"], // Point error to imageFile field
});


interface CreatePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreatePostDialog({ open, onOpenChange }: CreatePostDialogProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      caption: '',
      imageUrl: '',
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('imageFile', file, { shouldValidate: true });
      form.setValue('imageUrl', ''); // Clear URL if a file is chosen
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const clearPreview = () => {
    setPreview(null);
    form.setValue('imageFile', undefined, { shouldValidate: true });
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  const resetForm = () => {
    form.reset();
    clearPreview();
  }

  const handleOpenChange = (isOpen: boolean) => {
    if(!isOpen) {
        resetForm();
    }
    onOpenChange(isOpen);
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
        toast({
            variant: 'destructive',
            title: 'Not Authenticated',
            description: 'You must be logged in to create a post.',
        });
        return;
    }

    setIsLoading(true);
    try {
      let finalImageUrl = values.imageUrl;

      if (values.imageFile) {
        finalImageUrl = await uploadImage(values.imageFile, user.id);
      }

      if (!finalImageUrl) {
        throw new Error('Image could not be uploaded or processed.');
      }

      await createPost({
        caption: values.caption,
        src: finalImageUrl,
        user: user.user_metadata?.full_name || user.email || 'Anonymous',
        avatar: user.user_metadata?.avatar_url || `https://picsum.photos/seed/${user.id}/50`,
        type: 'image',
        user_id: user.id
      });

      toast({
        title: 'Success',
        description: 'Your post has been created!',
      });
      
      handleOpenChange(false);
      // A simple way to refresh the feed, ideally you'd use a more advanced state management
      router.refresh();

    } catch (error: any) {
      console.error("CLIENT-SIDE ERROR:", error);
      toast({
        variant: 'destructive',
        title: 'Post Creation Failed',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const { formState: { errors } } = form;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md flex flex-col max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl flex items-center gap-2">
            <Plus /> Create New Post
          </DialogTitle>
          <DialogDescription>
            Share your favorite anime moments with the community.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto -mx-6 px-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4" id="create-post-form">
            {preview ? (
                <div className="relative group">
                <Image src={preview} alt="Image preview" width={400} height={400} className="rounded-md w-full object-contain max-h-64 bg-muted" />
                <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity" onClick={clearPreview} type="button">
                    <X className="h-4 w-4" />
                </Button>
                </div>
            ) : (
                <div 
                    className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <UploadCloud className="h-10 w-10 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">Click or drag & drop to upload</p>
                    <p className="text-xs text-muted-foreground/80">PNG, JPG, GIF up to 10MB</p>
                    <Input
                        id="imageFile"
                        type="file"
                        accept="image/png, image/jpeg, image/gif"
                        className="sr-only"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                    />
                </div>
            )}
            
            {errors.imageFile && !preview && <p className="text-xs text-destructive">{errors.imageFile.message}</p>}


                <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Or
                    </span>
                </div>
                </div>

            <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                id="imageUrl"
                placeholder="https://example.com/image.png"
                {...form.register('imageUrl')}
                disabled={!!preview}
                />
                 {errors.imageUrl && <p className="text-xs text-destructive">{errors.imageUrl.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="caption">Caption</Label>
                <Textarea
                id="caption"
                placeholder="e.g., Just finished this masterpiece! #anime #frieren"
                {...form.register('caption')}
                className="min-h-[100px]"
                />
                {errors.caption && <p className="text-xs text-destructive">{errors.caption.message}</p>}
            </div>
            </form>
        </div>

        <DialogFooter className="mt-auto pt-4 border-t -mx-6 px-6">
          <DialogClose asChild>
            <Button type="button" variant="secondary" disabled={isLoading}>
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" form="create-post-form" className="glow-on-hover" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Post
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
