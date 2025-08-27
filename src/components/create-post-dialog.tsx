
'use client';

import { useState } from 'react';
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
import { createPost } from '@/services/posts';
import { useAuth } from '@/hooks/use-auth';
import { Loader2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  caption: z.string().min(1, 'Caption is required.').max(280, 'Caption is too long.'),
  imageUrl: z.string().url('Please enter a valid image URL.'),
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

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      caption: '',
      imageUrl: '',
    },
  });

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
      await createPost({
        caption: values.caption,
        src: values.imageUrl,
        user: user.displayName || user.email || 'Anonymous',
        avatar: user.photoURL || `https://picsum.photos/seed/${user.uid}/50`,
        type: 'image',
      });
      toast({
        title: 'Success',
        description: 'Your post has been created!',
      });
      form.reset();
      onOpenChange(false);
      // A simple way to refresh the feed, ideally you'd use a more advanced state management
      router.refresh();

    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Post Creation Failed',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl flex items-center gap-2">
            <Plus /> Create New Post
          </DialogTitle>
          <DialogDescription>
            Share your favorite anime moments with the community.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="caption">Caption</Label>
            <Textarea
              id="caption"
              placeholder="e.g., Just finished this masterpiece! #anime #frieren"
              {...form.register('caption')}
              className="min-h-[100px]"
            />
            {form.formState.errors.caption && <p className="text-xs text-destructive">{form.formState.errors.caption.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              placeholder="https://example.com/image.png"
              {...form.register('imageUrl')}
            />
            {form.formState.errors.imageUrl && <p className="text-xs text-destructive">{form.formState.errors.imageUrl.message}</p>}
          </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary" disabled={isLoading}>
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" className="glow-on-hover" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Post
          </Button>
        </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
