
'use server';

import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export interface Channel {
  id: string;
  name: string;
  members: number;
  tags: string[];
  image: string;
  created_at: string;
}

export async function getChannels(): Promise<Channel[]> {
  const cookieStore = cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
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
  );

  try {
    console.log("Fetching channels from Supabase...");
    const { data, error } = await supabase
      .from('channels')
      .select('*')
      .order('members', { ascending: false });

    if (error) {
      console.error('Error fetching channels:', error.message);
      throw new Error(error.message);
    }
    
    console.log(`Successfully fetched ${data.length} channels.`);
    return data as Channel[];
  } catch (error) {
    console.error('A critical error occurred in getChannels:', error);
    return [];
  }
}
