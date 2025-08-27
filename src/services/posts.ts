
'use server';

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { unstable_noStore as noStore } from 'next/cache';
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

const FormSchema = z.object({
  caption: z.string().min(1, 'Caption is required.'),
  imageFile: z.instanceof(File).refine(file => file.size > 0, 'An image file is required.'),
});

export type CreatePostState = {
  message?: string;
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

  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    console.error('Authentication Error:', userError);
    return { message: 'Authentication failed. Please log in again.' };
  }
  
  const validatedFields = FormSchema.safeParse({
    caption: formData.get('caption'),
    imageFile: formData.get('imageFile'),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }

  const { caption, imageFile } = validatedFields.data;
  
  const filePath = `public/${user.id}/${Date.now()}_${imageFile.name}`;
  const { error: uploadError } = await supabase.storage
    .from('posts')
    .upload(filePath, imageFile);

  if (uploadError) {
    console.error("Storage Error:", uploadError);
    return { message: 'Database Error: Failed to upload image.' };
  }

  const { data: { publicUrl } } = supabase.storage
    .from('posts')
    .getPublicUrl(filePath);

  if (!publicUrl) {
    return { message: 'Database Error: Could not get image URL.' };
  }

  const newPost = {
      user_id: user.id,
      user: user.user_metadata?.full_name || user.email || 'Anonymous',
      avatar: user.user_metadata?.avatar_url || `https://picsum.photos/seed/${user.id}/50`,
      caption: caption,
      src: publicUrl,
      type: 'image' as const
  };

  const { error: dbError } = await supabase
    .from('posts')
    .insert(newPost);

  if (dbError) {
    console.error('Database Insert Error:', dbError);
    return { message: 'Database Error: Failed to create post.' };
  }

  revalidatePath('/feed');
  return { message: 'success' };
}


export async function getPosts(count = 20): Promise<Post[]> {
  noStore();
  const cookieStore = cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options })
          } catch (error) {
            // The `set` method was called from a Server Component.
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options })
          } catch (error) {
            // The `delete` method was called from a Server Component.
          }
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

    if (error) throw error;
    
    return data as Post[];
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}
