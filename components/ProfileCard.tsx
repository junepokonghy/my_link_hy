"use client";

import { useState } from "react";
import type { ProfileData, SocialLink } from "@/data/profile";
import {
  BlogIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  GraduationCapIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

interface ProfileCardProps {
  profile: ProfileData;
  onNotify: (message: string) => void;
}

function renderSocialIcon(icon: SocialLink["icon"]) {
  switch (icon) {
    case "github":
      return <GithubIcon className="h-4 w-4" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedinIcon className="h-4 w-4" />;
    case "blog":
      return <BlogIcon className="h-4 w-4" />;
    case "mail":
      return <MailIcon className="h-4 w-4" />;
  }
}

export function ProfileCard({ profile, onNotify }: ProfileCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify("이메일이 복사되었습니다.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify("이메일 복사에 실패했습니다.");
    }
  };

  return (
    <aside
      aria-label="프로필 정보"
      className="ph-card p-5 sm:p-6 lg:sticky lg:top-20 lg:self-start"
    >
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 lg:flex-col lg:items-start lg:gap-4">
        {/* Avatar */}
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface-soft text-3xl font-extrabold text-ink sm:h-24 sm:w-24">
          <span aria-hidden="true">{profile.avatarInitial}</span>
        </div>

        {/* Name, handle, bio */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-[24px] leading-[1.33] font-extrabold tracking-[-0.6px] text-ink sm:text-[26px]">
              {profile.name}
            </h1>
            <span className="rounded-full bg-accent-blue-soft px-2 py-0.5 text-[11px] font-semibold tracking-wide text-link-blue uppercase">
              HYU
            </span>
          </div>

          <p className="mt-0.5 font-mono text-[13px] font-medium text-mute">
            {profile.handle}
          </p>

          <p className="mt-3 text-[15px] leading-[1.6] text-body">
            {profile.bio}
          </p>
        </div>
      </div>

      {/* Meta rows */}
      <div className="mt-5 flex flex-col gap-2 border-t border-hairline-soft pt-4 text-[13px] font-medium text-body">
        <div className="flex items-center gap-2">
          <GraduationCapIcon className="h-4 w-4 shrink-0 text-mute" />
          <span>{profile.affiliation}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPinIcon className="h-4 w-4 shrink-0 text-mute" />
          <span>{profile.location}</span>
        </div>
      </div>

      {/* Interest Tags as inline code chips */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {profile.tags.map((tag) => (
          <span
            key={tag.label}
            className="rounded-xs bg-surface-soft px-2 py-1 font-mono text-[12px] font-medium text-ink"
          >
            {tag.label}
          </span>
        ))}
      </div>

      {/* Social Links List (doc-sidebar style) */}
      <nav
        aria-label="소셜 링크"
        className="mt-5 border-t border-hairline-soft pt-4"
      >
        <p className="mb-2 text-[12px] font-bold tracking-wide text-mute uppercase">
          Channels
        </p>
        <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
          {profile.socials.map((social) => {
            const isMail = social.href.startsWith("mailto:");
            return (
              <li key={social.name}>
                <a
                  href={social.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noopener noreferrer"}
                  aria-label={
                    isMail
                      ? `${social.name} 보내기`
                      : `${social.name} (새 창에서 열림)`
                  }
                  className="ph-focus flex min-h-10 items-center justify-between gap-2 rounded-md px-2.5 py-2 text-[14px] font-medium text-body hover:bg-surface-soft hover:text-ink"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-hairline bg-surface-doc text-ink">
                      {renderSocialIcon(social.icon)}
                    </span>
                    <span className="truncate">{social.name}</span>
                  </span>
                  <span className="hidden truncate font-mono text-[12px] text-ash lg:inline">
                    {social.handle}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* One-click Email Copy Button */}
      <button
        type="button"
        onClick={handleCopyEmail}
        className="ph-btn-secondary ph-focus mt-4 flex h-10 w-full cursor-pointer items-center justify-center gap-2 px-3 text-[13px] font-semibold"
      >
        {copied ? (
          <>
            <CheckIcon className="h-4 w-4 shrink-0 text-accent-green" />
            <span className="text-accent-green">이메일 복사됨</span>
          </>
        ) : (
          <>
            <CopyIcon className="h-4 w-4 shrink-0 text-mute" />
            <span className="truncate font-mono text-[12px]">{profile.email}</span>
          </>
        )}
      </button>
    </aside>
  );
}
