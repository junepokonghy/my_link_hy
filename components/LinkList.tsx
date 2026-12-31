import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { ProfileLink } from "@/data/profile";
import { LinkCard } from "./LinkCard";

interface LinkListProps {
  links: ProfileLink[];
  eyebrow?: string;
  title?: string;
  headingId?: string;
  className?: string;
}

export function LinkList({
  links,
  eyebrow,
  title,
  headingId = "links-heading",
  className,
}: LinkListProps) {
  const showHeader = Boolean(eyebrow || title);

  return (
    <section
      aria-labelledby={showHeader ? headingId : undefined}
      className={cn("flex flex-col gap-5", className)}
    >
      {showHeader ? (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              {eyebrow ? (
                <p className="text-xs font-bold tracking-wide text-mute uppercase">
                  {eyebrow}
                </p>
              ) : null}
              {title ? (
                <h1
                  id={headingId}
                  className="mt-1 text-2xl leading-tight font-extrabold tracking-tight text-ink"
                >
                  {title}
                </h1>
              ) : null}
            </div>
            <Badge
              variant="outline"
              className="border-hairline bg-surface-soft px-2.5 py-0.5 font-mono text-xs font-medium text-mute"
            >
              {links.length} items
            </Badge>
          </div>
          <Separator className="bg-hairline" />
        </div>
      ) : null}

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {links.map((link) => (
          <li
            key={link.id}
            className={cn("min-w-0", link.featured && "sm:col-span-2")}
          >
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </section>
  );
}
