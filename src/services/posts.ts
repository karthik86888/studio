
'use server';

import { db, storage } from '@/lib/firebase';
import { collection, getDocs, orderBy, query, limit, Timestamp, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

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

export async function uploadImage(file: File, userId: string): Promise<string> {
    if (!file) {
        throw new Error("No file provided for upload.");
    }
    const storageRef = ref(storage, `posts/${userId}/${Date.now()}_${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
}

export async function getPosts(count = 20): Promise<Post[]> {
  try {
    const postsCol = collection(db, 'posts');
    const q = query(postsCol, orderBy('createdAt', 'desc'), limit(count));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        const timestamp = data.createdAt as Timestamp;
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
