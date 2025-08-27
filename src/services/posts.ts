'use server';

import { db } from '@/lib/firebase';
import { collection, getDocs, orderBy, query, limit, Timestamp, addDoc } from 'firebase/firestore';

export interface Post {
  id: string;
  type: "image" | "gif" | "video" | "art";
  user: string;
  avatar: string;
  src: string;
  caption: string;
  createdAt: Timestamp;
}

async function seedPosts() {
    const postsCol = collection(db, 'posts');

    const postsToSeed = Array.from({ length: 12 }, (_, i) => ({
        type: ["image", "gif", "video", "art"][i % 4] as "image" | "gif" | "video" | "art",
        user: `User${i + 1}`,
        avatar: `https://picsum.photos/50?random=${i}`,
        src: `https://picsum.photos/600/800?random=${i}`,
        caption: `This is a cool ${["image", "gif", "video", "fan art"][i % 4]} post! #anime #awesome`,
        createdAt: Timestamp.now(),
    }));

    const seedPromises = postsToSeed.map(post => addDoc(postsCol, post));
    await Promise.all(seedPromises);
    console.log("Database seeded with 12 posts.");
}


export async function getPosts(count = 12): Promise<Post[]> {
  try {
    const postsCol = collection(db, 'posts');
    const q = query(postsCol, orderBy('createdAt', 'desc'), limit(count));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
        console.log("No posts found, seeding database...");
        await seedPosts();
        const seededSnapshot = await getDocs(q);
        return seededSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
    }

    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}
