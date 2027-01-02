"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { ProfileData, ProfileLink } from "@/data/profile";
import { fetchLinksFromFirestore } from "@/lib/firestore-links";
import { AddLinkDialog } from "./AddLinkDialog";
import { ArrowUpIcon } from "./Icons";
import { LinkCard } from "./LinkCard";
import { ProfileCard } from "./ProfileCard";
import { ProjectCard } from "./ProjectCard";
import { Toast } from "./Toast";
import { TopBar } from "./TopBar";

interface ProfilePageClientProps {
  profile: ProfileData;
}

export function ProfilePageClient({ profile }: ProfilePageClientProps) {
  const [links, setLinks] = useState<ProfileLink[]>(profile.links);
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="top" className="flex flex-1 flex-col bg-canvas">
      <TopBar
        name={profile.name}
        email={profile.email}
        onNotify={handleNotify}
      />

      <main className="mx-auto grid w-full max-w-[1160px] flex-1 grid-cols-1 gap-6 px-4 py-6 sm:max-w-[720px] sm:px-6 sm:py-8 lg:max-w-[1160px] lg:grid-cols-[296px_1fr] lg:items-start lg:gap-8 lg:px-8 lg:py-10">
        {/* Left Sticky Sidebar (Profile) */}
        <ProfileCard profile={profile} onNotify={handleNotify} />

        {/* Right Doc-Style Content Area */}
        <div className="flex min-w-0 flex-col gap-8">
          {/* Intro Doc Card + Callout + Inverted Dark Code Island */}
          <section
            id="about-code"
            aria-label="소개"
            className="rounded-md border border-hairline bg-surface-doc p-5 sm:p-6"
          >
            <p className="text-[12px] font-bold tracking-wide text-mute uppercase">
              00 · Welcome
            </p>
            <h2 className="mt-1.5 text-[24px] leading-[1.33] font-extrabold tracking-[-0.6px] text-ink sm:text-[28px]">
              안녕하세요, {profile.name}의 링크 노트입니다.
            </h2>
            <p className="mt-2 text-[15px] leading-[1.7] text-body">
              {profile.bio} 궁금한 프로젝트나 나누고 싶은 이야기가 있다면 아래 링크로 편하게 들러주세요.
            </p>

            {/* PostHog-style green pastel callout banner */}
            <div className="mt-4 flex items-start gap-2.5 rounded-md bg-accent-green-soft px-4 py-3 text-[14px] leading-[1.55] text-ink">
              <span aria-hidden="true" className="shrink-0">
                ✅
              </span>
              <p>
                <strong className="font-bold">{profile.statusText}</strong> — 가벼운 커피챗, 스터디, 팀 프로젝트 제안을 언제든 환영합니다.
              </p>
            </div>

            {/* Clean profile summary grid replacing the raw JSON code block */}
            <dl className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-hairline-soft bg-hairline-soft sm:grid-cols-2">
              <div className="bg-surface-card px-4 py-3">
                <dt className="text-xs font-semibold text-mute">이름</dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink">
                  {profile.name}
                </dd>
              </div>
              <div className="bg-surface-card px-4 py-3">
                <dt className="text-xs font-semibold text-mute">소속</dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink">
                  {profile.affiliation}
                </dd>
              </div>
              <div className="bg-surface-card px-4 py-3">
                <dt className="text-xs font-semibold text-mute">위치</dt>
                <dd className="mt-0.5 text-sm font-semibold text-ink">
                  {profile.location}
                </dd>
              </div>
              <div className="bg-surface-card px-4 py-3">
                <dt className="text-xs font-semibold text-mute">관심 분야</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {profile.tags.map((t) => (
                    <Badge
                      key={t.label}
                      variant="secondary"
                      className="rounded-sm bg-surface-soft px-2 py-0.5 text-xs font-medium text-ink"
                    >
                      {t.label.replace(/^#/, "")}
                    </Badge>
                  ))}
                </dd>
              </div>
            </dl>
          </section>

          {/* 01 LINKS */}
          <section aria-labelledby="links-heading" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5">
              <h2
                id="links-heading"
                className="text-[16px] font-bold tracking-wide text-ink uppercase sm:text-[18px]"
              >
                01 · Links
              </h2>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[12px] font-medium text-mute">
                  {links.length} items
                </span>
                <AddLinkDialog onAddLink={handleAddLink} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {links.map((link) => (
                <LinkCard key={link.id} link={link} />
              ))}
            </div>
          </section>

          {/* 02 FEATURED WORK */}
          <section aria-labelledby="projects-heading" className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-hairline pb-2.5">
              <h2
                id="projects-heading"
                className="text-[16px] font-bold tracking-wide text-ink uppercase sm:text-[18px]"
              >
                02 · Featured Work
              </h2>
              <span className="font-mono text-[12px] font-medium text-mute">
                {profile.projects.length} projects
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Flat Canvas Footer with hairline top rule */}
      <footer className="mt-8 border-t border-hairline bg-canvas">
        <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-7 sm:max-w-[720px] sm:px-6 lg:max-w-[1160px] lg:px-8">
          <div className="flex flex-col gap-1">
            <p className="text-[13px] font-semibold text-ink">
              © 2026 {profile.name} · {profile.affiliation}
            </p>
            <p className="font-mono text-[12px] text-mute">
              Styled with DESIGN.md (PostHog via getdesign.md)
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="맨 위로 이동"
            className="ph-btn-secondary ph-focus inline-flex h-9 cursor-pointer items-center gap-1.5 px-3 text-[13px] font-semibold"
          >
            <ArrowUpIcon className="h-3.5 w-3.5" />
            <span>맨 위로</span>
          </button>
        </div>
      </footer>

      <Toast message={toastMessage} />
    </div>
  );
}
