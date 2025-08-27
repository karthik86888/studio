
'use server';

import { createClient } from '@/lib/supabase';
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

export async function uploadImage(file: File, userId: string): Promise<string> {
    noStore();
    const supabase = createClient();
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
  const supabase = createClient();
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

export async function createPost(post: Omit<NewPost, 'type'>): Promise<void> {
  noStore();
  const supabase = createClient();
  try {
    const { data, error } = await supabase
      .from('posts')
      .insert([
        { ...post, type: 'image' } // Always set type to 'image' for now
      ]);
    
    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }

  } catch (error) {
    console.error("Error creating post:", error);
    throw new Error("Could not create post. An unexpected response was received from the server.");
  }
}
