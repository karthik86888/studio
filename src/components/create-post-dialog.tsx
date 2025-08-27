
'use client';

import { useEffect, useState, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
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
import { createPost, CreatePostState } from '@/services/posts';
import { Loader2, Plus, UploadCloud, X } from 'lucide-react';
import Image from 'next/image';

interface CreatePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" form="create-post-form" className="glow-on-hover" disabled={pending}>
            {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Post
        </Button>
    )
}


export function CreatePostDialog({ open, onOpenChange }: CreatePostDialogProps) {
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  
  const initialState: CreatePostState = { message: undefined, errors: {} };
  const [state, dispatch] = useActionState(createPost, initialState);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const clearPreview = () => {
    setPreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  const resetForm = () => {
    formRef.current?.reset();
    clearPreview();
  }

  const handleOpenChange = (isOpen: boolean) => {
    if(!isOpen) {
        resetForm();
    }
    onOpenChange(isOpen);
  }

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        variant: 'destructive',
        title: 'Post Creation Failed',
        description: state.message,
      });
    }
    if (state.message === 'success') {
      toast({
        title: 'Success!',
        description: 'Your post has been created.',
      });
      handleOpenChange(false);
    }
  }, [state, toast]);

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
            <form action={dispatch} className="space-y-4 py-4" id="create-post-form" ref={formRef}>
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
                </div>
            )}
            
            <Input
                id="imageFile"
                name="imageFile"
                type="file"
                accept="image/png, image/jpeg, image/gif"
                className="sr-only"
                ref={fileInputRef}
                onChange={handleFileChange}
                required
            />
            {state.errors?.imageFile && !preview && (
              <p className="text-xs text-destructive">{state.errors.imageFile[0]}</p>
            )}
           
            <div className="space-y-2">
                <Label htmlFor="caption">Caption</Label>
                <Textarea
                    id="caption"
                    name="caption"
                    placeholder="e.g., Just finished this masterpiece! #anime #frieren"
                    className="min-h-[100px]"
                    required
                />
                 {state.errors?.caption && (
                    <p className="text-xs text-destructive">{state.errors.caption[0]}</p>
                 )}
            </div>
            </form>
        </div>

        <DialogFooter className="mt-auto pt-4 border-t -mx-6 px-6">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <SubmitButton />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
