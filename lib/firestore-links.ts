import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import type { ProfileLink } from "@/data/profile";
import { db } from "@/lib/firebase";

const ANONYMOUS_LINKS_COLLECTION = collection(db, "users", "anonymous", "links");

export interface CreateFirestoreLinkInput {
  title: string;
  url: string;
}

/**
 * Saves a link document to `users/anonymous/links` in Firestore
 * with `title`, `url`, `createdAt`, and `updatedAt` (serverTimestamp).
 */
export async function addLinkToFirestore({
  title,
  url,
}: CreateFirestoreLinkInput): Promise<string> {
  const docRef = await addDoc(ANONYMOUS_LINKS_COLLECTION, {
    title,
    url,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return docRef.id;
}

/**
 * Fetches link documents from `users/anonymous/links` in Firestore,
 * ordered by `createdAt` descending (newest first).
 */
export async function fetchLinksFromFirestore(): Promise<ProfileLink[]> {
  const q = query(ANONYMOUS_LINKS_COLLECTION, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      title: typeof data.title === "string" ? data.title : "",
      description: "Firestore에 저장된 링크입니다.",
      url: typeof data.url === "string" ? data.url : "",
      icon: "sparkles",
      color: "surface",
    };
  });
}

