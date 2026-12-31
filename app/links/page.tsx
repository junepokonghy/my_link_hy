import type { Metadata } from "next";
import Link from "next/link";
import { LinkList } from "@/components/LinkList";
import { SketchBadgeIcon } from "@/components/SketchBadgeIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { mockLinks } from "@/data/links.mock";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: `링크 목록 | ${profileData.name}`,
  description: `${profileData.name}의 작업물·문서·채널 링크 목록입니다.`,
};

export default function LinksPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-canvas">
      <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-xs">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href="/"
            className="ph-focus inline-flex items-center gap-2 rounded-md text-sm font-bold tracking-tight text-ink"
          >
            <SketchBadgeIcon className="h-7 w-7 shrink-0" />
            <span>{profileData.name}</span>
            <Badge
              variant="secondary"
              className="hidden rounded-xs bg-surface-soft px-1.5 py-0.5 font-mono text-xs font-medium text-mute sm:inline-flex"
            >
              mylink
            </Badge>
          </Link>

          <span className="font-mono text-xs font-medium text-mute">
            /links
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
        <LinkList
          links={mockLinks}
          eyebrow="Links"
          title="링크 목록"
          headingId="links-page-heading"
        />
      </main>

      <footer className="mt-auto bg-canvas">
        <Separator className="bg-hairline" />
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-6 sm:px-6">
          <p className="text-xs font-semibold text-mute">
            © 2026 {profileData.name} · {profileData.affiliation}
          </p>
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="/" />}
            className="text-xs font-semibold text-link-teal hover:bg-surface-soft hover:text-ink"
          >
            프로필 홈으로
          </Button>
        </div>
      </footer>
    </div>
  );
}
