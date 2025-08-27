
'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, orderBy, query, limit, Timestamp, addDoc, serverTimestamp } from 'firebase/firestore';

export interface Post {
  id: string;
  type: "image" | "gif" | "video" | "art";
  user: string;
  avatar: string;
  src: string;
  caption: string;
  createdAt: { seconds: number; nanoseconds: number; };
}

export type NewPost = Omit<Post, 'id' | 'createdAt'>;

export async function getPosts(count = 20): Promise<Post[]> {
  try {
    const postsCol = collection(db, 'posts');
    const q = query(postsCol, orderBy('createdAt', 'desc'), limit(count));
    const querySnapshot = await getDocs(q);
    
    // Initial seeding logic has been removed as the database is populated.
    // If you need to re-seed, you can add a separate script or function.

    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        const timestamp = data.createdAt as Timestamp;
        // Ensure timestamp exists before trying to access its properties
        const createdAt = timestamp ? {
            seconds: timestamp.seconds,
            nanoseconds: timestamp.nanoseconds
        } : { seconds: 0, nanoseconds: 0 };

        return { 
            id: doc.id,
            ...data,
            createdAt,
        } as Post;
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    // Return an empty array or re-throw the error as appropriate for your app's error handling strategy.
    return [];
  }
}

export async function createPost(post: NewPost): Promise<void> {
  try {
    const postsCol = collection(db, 'posts');
    await addDoc(postsCol, {
      ...post,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error creating post:", error);
    throw new Error("Could not create post.");
  }
}
