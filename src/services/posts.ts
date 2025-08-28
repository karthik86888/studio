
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

const FormSchema = z.object({
  caption: z.string().min(1, 'Caption is required.'),
  imageFile: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'An image file is required.')
    .refine((file) => file.size <= 10 * 1024 * 1024, 'Image must be less than 10MB.')
    .refine(
      (file) => ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"].includes(file.type),
      'Only .jpg, .jpeg, .png, .gif and .webp formats are supported.'
    ),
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
  console.log("-----------------------------------------");
  console.log("`createPost` server action initiated.");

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

  console.log("Step 1: Authenticating user...");
  const { data: { user }, error: userError } = await supabase.auth.getUser();

  if (userError || !user) {
    console.error("Authentication failed:", userError?.message || "User not found.");
    return { message: `Authentication failed: ${userError?.message || "Please log in again."}` };
  }
  console.log(`User authenticated successfully: ${user.id}`);

  console.log("Step 2: Validating form data...");
  const validatedFields = FormSchema.safeParse({
    caption: formData.get('caption'),
    imageFile: formData.get('imageFile'),
  });

  if (!validatedFields.success) {
    console.error("Form validation failed:", validatedFields.error.flatten().fieldErrors);
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your input.',
    };
  }
  const { caption, imageFile } = validatedFields.data;
  console.log("Form data validated successfully.");

  const filePath = `${user.id}/${Date.now()}_${imageFile.name}`;

  try {
    console.log(`Step 3: Uploading image to storage at path: ${filePath}`);
    const { error: uploadError } = await supabase.storage
      .from('posts')
      .upload(filePath, imageFile, {
        contentType: imageFile.type
      });

    if (uploadError) {
      console.error("Storage upload failed:", uploadError);
      throw new Error(`Storage Error: ${uploadError.message}`);
    }
    console.log("Image uploaded successfully.");

    console.log("Step 4: Retrieving public URL for the image...");
    const { data: { publicUrl } } = supabase.storage
      .from('posts')
      .getPublicUrl(filePath);

    if (!publicUrl) {
      console.error("Failed to get public URL.");
      throw new Error('Storage Error: Could not get public URL for the image.');
    }
    console.log(`Public URL retrieved: ${publicUrl}`);

    console.log("Step 5: Inserting new post into the database...");
    const newPost = {
      user_id: user.id,
      user: user.user_metadata?.full_name || user.email,
      avatar: user.user_metadata?.avatar_url || `https://picsum.photos/seed/${user.id}/100`,
      caption: caption,
      src: publicUrl,
      type: 'image' as const
    };

    const { error: dbError } = await supabase.from('posts').insert(newPost);

    if (dbError) {
      console.error('Database insert failed:', dbError);
      throw new Error(`Database Error: ${dbError.message}`);
    }
    console.log("Post inserted into database successfully.");
  
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    console.error('An error occurred during post creation:', errorMessage);
    return { message: `Post creation failed: ${errorMessage}` };
  }
  
  console.log("Step 6: Post created. Revalidating feed path...");
  revalidatePath('/feed');
  
  console.log("`createPost` server action finished successfully.");
  console.log("-----------------------------------------");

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
