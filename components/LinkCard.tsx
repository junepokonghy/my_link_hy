import type { ProfileLink } from "@/data/profile";
import {
  ArrowUpRightIcon,
  BlogIcon,
  BriefcaseIcon,
  CodeIcon,
  FileIcon,
  MailIcon,
  SparklesIcon,
} from "./Icons";

interface LinkCardProps {
  link: ProfileLink;
}

function renderLinkIcon(icon: ProfileLink["icon"]) {
  switch (icon) {
    case "sparkles":
      return <SparklesIcon className="h-5 w-5" />;
    case "book":
      return <BlogIcon className="h-5 w-5" />;
    case "briefcase":
      return <BriefcaseIcon className="h-5 w-5" />;
    case "code":
      return <CodeIcon className="h-5 w-5" />;
    case "mail":
      return <MailIcon className="h-5 w-5" />;
    case "file":
      return <FileIcon className="h-5 w-5" />;
  }
}

export function LinkCard({ link }: LinkCardProps) {
  const isMail = link.href.startsWith("mailto:");

  return (
    <a
      href={link.href}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      className={`ph-card ph-card-link ph-focus group flex min-h-14 items-start gap-3.5 p-5 ${
        link.featured ? "sm:col-span-2" : ""
      }`}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface-soft text-ink">
        {renderLinkIcon(link.icon)}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-[16px] leading-[1.4] font-semibold text-ink">
            {link.title}
          </h3>
          {link.badge ? (
            <span className="rounded-full bg-accent-blue-soft px-2 py-0.5 text-[11px] font-semibold tracking-wide text-link-blue uppercase">
              {link.badge}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-[14px] leading-[1.55] text-body">
          {link.description}
        </p>
      </div>

      <ArrowUpRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-mute transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
      <span className="sr-only">
        {isMail ? "이메일 보내기" : "새 창에서 열림"}
      </span>
    </a>
  );
}
