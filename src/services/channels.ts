
'use server';

import { createServerClient } from '@supabase/ssr';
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
      },
    }
  );

  try {
    const { data, error } = await supabase
      .from('channels')
      .select('*')
      .order('members', { ascending: false });

    if (error) {
      console.error('Error fetching channels:', error);
      throw new Error(error.message);
    }

    return data as Channel[];
  } catch (error) {
    console.error('Error in getChannels:', error);
    return [];
  }
}
