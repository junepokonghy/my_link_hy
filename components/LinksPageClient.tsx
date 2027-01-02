"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ProfileLink } from "@/data/profile";
import { fetchLinksFromFirestore } from "@/lib/firestore-links";
import { AddLinkDialog } from "./AddLinkDialog";
import { LinkList } from "./LinkList";
import { Toast } from "./Toast";

interface LinksPageClientProps {
  initialLinks: ProfileLink[];
}

export function LinksPageClient({ initialLinks }: LinksPageClientProps) {
  const [links, setLinks] = useState<ProfileLink[]>(initialLinks);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const reloadLinks = useCallback(async () => {
    try {
      const firestoreLinks = await fetchLinksFromFirestore();
      if (firestoreLinks.length === 0) return;

      setLinks((prev) => {
        const firestoreIds = new Set(firestoreLinks.map((item) => item.id));
        const remaining = prev.filter((item) => !firestoreIds.has(item.id));
        return [...firestoreLinks, ...remaining];
      });
    } catch (error) {
      console.error("Failed to fetch links from Firestore:", error);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadLinks() {
      if (!active) return;
      await reloadLinks();
    }

    void loadLinks();

    return () => {
      active = false;
    };
  }, [reloadLinks]);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      timerRef.current = null;
    }, 2500);
  }, []);

  const handleAddLink = useCallback(
    (newLink: ProfileLink) => {
      setLinks((prev) => [
        newLink,
        ...prev.filter((item) => item.id !== newLink.id),
      ]);
      void reloadLinks();
      handleNotify(`"${newLink.title}" 링크가 추가되었습니다.`);
    },
    [handleNotify, reloadLinks]
  );

  return (
    <>
      <LinkList
        links={links}
        eyebrow="Links"
        title="링크 목록"
        headingId="links-page-heading"
        headerAction={<AddLinkDialog onAddLink={handleAddLink} />}
      />
      <Toast message={toastMessage} />
    </>
  );
}
