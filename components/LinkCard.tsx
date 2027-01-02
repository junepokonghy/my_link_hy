import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  className?: string;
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

export function LinkCard({ link, className }: LinkCardProps) {
  const isMail = link.url.startsWith("mailto:");

  return (
    <a
      href={link.url}
      target={isMail ? undefined : "_blank"}
      rel={isMail ? undefined : "noopener noreferrer"}
      className={cn(
        "ph-focus group block h-full rounded-md",
        link.featured && "sm:col-span-2",
        className
      )}
    >
      <Card
        size="sm"
        className="h-full rounded-md border border-hairline bg-surface-card py-5 ring-0 transition-colors duration-150 group-hover:border-ink group-hover:bg-surface-doc"
      >
        <CardHeader className="flex flex-row items-start gap-3.5 px-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface-soft text-ink">
            {renderLinkIcon(link.icon)}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <CardTitle className="flex min-w-0 flex-wrap items-center gap-2 text-[16px] leading-[1.4] font-semibold text-ink">
              <span className="break-words">{link.title}</span>
              {link.badge ? (
                <Badge
                  variant="secondary"
                  className="h-auto rounded-full bg-accent-blue-soft px-2 py-0.5 text-[11px] font-semibold tracking-wide text-link-blue uppercase"
                >
                  {link.badge}
                </Badge>
              ) : null}
            </CardTitle>

            <CardDescription className="text-[14px] leading-[1.55] text-body">
              {link.description}
            </CardDescription>
          </div>

          <CardAction className="shrink-0 pt-0.5">
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-mute transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
          </CardAction>
        </CardHeader>
      </Card>
      <span className="sr-only">
        {isMail ? "이메일 보내기" : "새 창에서 열림"}
      </span>
    </a>
  );
}
