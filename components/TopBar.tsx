"use client";

import { ShareIcon } from "./Icons";
import { SketchBadgeIcon } from "./SketchBadgeIcon";

interface TopBarProps {
  name: string;
  email: string;
  onNotify: (message: string) => void;
}

export function TopBar({ name, email, onNotify }: TopBarProps) {
  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      onNotify("페이지 링크가 복사되었습니다.");
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        onNotify("페이지 링크가 복사되었습니다.");
      } catch {
        onNotify("링크 복사에 실패했습니다.");
      }
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 w-full max-w-[1160px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark + sketchbook mark */}
        <a
          href="#top"
          className="ph-focus inline-flex items-center gap-2 rounded-md text-[15px] font-bold tracking-tight text-ink"
        >
          <SketchBadgeIcon className="h-7 w-7 shrink-0" />
          <span>{name}</span>
          <span className="hidden rounded-xs bg-surface-soft px-1.5 py-0.5 font-mono text-[11px] font-medium text-mute sm:inline">
            mylink
          </span>
        </a>

        {/* Quick nav (PC) */}
        <nav
          aria-label="섹션 이동"
          className="hidden items-center gap-1 md:flex"
        >
          <a
            href="#links-heading"
            className="ph-focus rounded-md px-3 py-1.5 text-sm font-semibold text-body hover:bg-surface-soft hover:text-ink"
          >
            Links
          </a>
          <a
            href="#projects-heading"
            className="ph-focus rounded-md px-3 py-1.5 text-sm font-semibold text-body hover:bg-surface-soft hover:text-ink"
          >
            Projects
          </a>
          <a
            href="#about-code"
            className="ph-focus rounded-md px-3 py-1.5 text-sm font-semibold text-body hover:bg-surface-soft hover:text-ink"
          >
            About
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            aria-label="페이지 링크 공유하기"
            className="ph-btn-secondary ph-focus inline-flex h-9 cursor-pointer items-center gap-1.5 px-3 text-[13px] font-bold"
          >
            <ShareIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">공유</span>
          </button>

          <a
            href={`mailto:${email}`}
            className="ph-btn-primary ph-focus inline-flex h-9 items-center px-3.5 text-[13px] font-bold sm:px-4 sm:text-[14px]"
          >
            연락하기
          </a>
        </div>
      </div>
    </header>
  );
}
