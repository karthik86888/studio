
'use server';

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { unstable_noStore as noStore } from 'next/cache';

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

export type NewPost = Omit<Post, 'id' | 'created_at'>;

const createServerSideClient = () => {
    const cookieStore = cookies()

    return createServerClient(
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
                  // This can be ignored if you have middleware refreshing
                  // user sessions.
                }
              },
              remove(name: string, options: CookieOptions) {
                try {
                  cookieStore.set({ name, value: '', ...options })
                } catch (error) {
                  // The `delete` method was called from a Server Component.
                  // This can be ignored if you have middleware refreshing
                  // user sessions.
                }
              },
            },
        }
    )
}


export async function uploadImage(file: File, userId: string): Promise<string> {
    noStore();
    const supabase = createServerSideClient();
    if (!file) {
        throw new Error("No file provided for upload.");
    }
    const filePath = `public/${userId}/${Date.now()}_${file.name}`;
    const { error: uploadError } = await supabase.storage
        .from('posts')
        .upload(filePath, file);

    if (uploadError) {
        console.error("Error uploading image:", uploadError);
        throw new Error("Could not upload image.");
    }

    const { data } = supabase.storage
        .from('posts')
        .getPublicUrl(filePath);

    return data.publicUrl;
}

export async function getPosts(count = 20): Promise<Post[]> {
  noStore();
  const supabase = createServerSideClient();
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

export async function createPost(post: NewPost): Promise<void> {
  noStore();
  const supabase = createServerSideClient();
  try {
    const { error } = await supabase
      .from('posts')
      .insert([post]);
    
    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }

  } catch (error) {
    console.error("Error creating post:", error);
    throw new Error("Could not create post. An unexpected response was received from the server.");
  }
}
