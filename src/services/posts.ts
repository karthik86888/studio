
'use server';

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

export interface Post {
  id: string;
  type: "image" | "gif" | "video" | "art";
  user: string;
  avatar: string;
  src: string;
  caption: string;
  created_at: string;
  user_id: string;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];

const FormSchema = z.object({
  caption: z.string().min(1, 'Caption is required.'),
  imageFile: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'An image file is required.')
    .refine((file) => file.size <= MAX_FILE_SIZE, 'Image must be less than 10MB.')
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), 'Only .jpg, .jpeg, .png, .gif and .webp formats are supported.'),
});

export type CreatePostState = {
  message?: string | null;
  errors?: {
    caption?: string[];
    imageFile?: string[];
  };
};

export async function createPost(
  prevState: CreatePostState,
  formData: FormData
): Promise<CreatePostState> {
  const cookieStore = cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    console.error("Create Post Error: User not authenticated");
    return { message: 'Authentication failed. Please log in again.' };
  }

  const validatedFields = FormSchema.safeParse({
    caption: formData.get('caption'),
    imageFile: formData.get('imageFile'),
  });

  if (!validatedFields.success) {
    console.error("Create Post Error: Validation failed", validatedFields.error.flatten().fieldErrors);
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }

  const { caption, imageFile } = validatedFields.data;

  try {
    const filePath = `${user.id}/${Date.now()}_${imageFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from('posts')
      .upload(filePath, imageFile, {
        contentType: imageFile.type,
      });

    if (uploadError) {
      console.error("Storage Upload Error:", uploadError);
      return { message: `Database Error: Failed to upload image. ${uploadError.message}` };
    }

    const { data: { publicUrl } } = supabase.storage
      .from('posts')
      .getPublicUrl(filePath);

    if (!publicUrl) {
      console.error("Storage URL Error: Could not get public URL for the image.");
      return { message: 'Database Error: Could not get public URL for the image.' };
    }

    const newPost = {
      user_id: user.id,
      user: user.user_metadata?.full_name || user.email || 'Anonymous',
      avatar: user.user_metadata?.avatar_url || `https://picsum.photos/seed/${user.id}/100`,
      caption: caption,
      src: publicUrl,
      type: 'image' as const
    };

    const { error: dbError } = await supabase.from('posts').insert(newPost);

    if (dbError) {
      console.error('Database Insert Error:', dbError);
      return { message: `Database Error: Failed to create post. ${dbError.message}` };
    }

  } catch (error) {
    console.error('Unexpected Error in createPost:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return { message: `An unexpected error occurred: ${errorMessage}` };
  }

  revalidatePath('/feed');
  return { message: 'success' };
}


export async function getPosts(count = 20): Promise<Post[]> {
    const cookieStore = cookies()
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            get(name: string) {
              return cookieStore.get(name)?.value
            },
          },
        }
      );

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(count);

    if (error) {
        console.error("Error fetching posts:", error);
        throw new Error(error.message);
    };
    
    return data as Post[];
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}
