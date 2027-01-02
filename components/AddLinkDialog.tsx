"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircleIcon, PlusIcon } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { cn } from "cn";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ProfileLink } from "@/data/profile";
import { addLinkToFirestore } from "@/lib/firestore-links";
import {
  BlogIcon,
  BriefcaseIcon,
  CodeIcon,
  FileIcon,
  MailIcon,
  SparklesIcon,
} from "./Icons";

interface AddLinkDialogProps {
  onAddLink: (link: ProfileLink) => void;
  className?: string;
}

const TITLE_MIN_LENGTH = 2;
const TITLE_MAX_LENGTH = 60;
const DESCRIPTION_MAX_LENGTH = 120;
const BADGE_MAX_LENGTH = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const addLinkSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "링크 제목을 입력해 주세요.")
    .min(TITLE_MIN_LENGTH, `제목은 ${TITLE_MIN_LENGTH}자 이상 입력해 주세요.`)
    .max(TITLE_MAX_LENGTH, `제목은 ${TITLE_MAX_LENGTH}자 이하로 입력해 주세요.`),
  url: z
    .string()
    .trim()
    .min(1, "링크 주소(url)를 입력해 주세요.")
    .superRefine((value, ctx) => {
      if (value.startsWith("mailto:")) {
        const email = value.slice("mailto:".length).split("?")[0].trim();
        if (!EMAIL_PATTERN.test(email)) {
          ctx.addIssue({
            code: "custom",
            message:
              "올바른 이메일 주소 형식(예: mailto:name@example.com)으로 입력해 주세요.",
          });
        }
        return;
      }
      try {
        const parsed = new URL(value);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          ctx.addIssue({
            code: "custom",
            message:
              "http://, https:// 또는 mailto: 로 시작하는 주소를 입력해 주세요.",
          });
          return;
        }
        const hasValidHost =
          parsed.hostname === "localhost" || parsed.hostname.includes(".");
        if (!hasValidHost) {
          ctx.addIssue({
            code: "custom",
            message:
              "올바른 도메인이 포함된 URL(예: https://example.com)을 입력해 주세요.",
          });
        }
      } catch {
        ctx.addIssue({
          code: "custom",
          message: "올바른 URL 형식(예: https://example.com)으로 입력해 주세요.",
        });
      }
    }),
  description: z
    .string()
    .trim()
    .max(
      DESCRIPTION_MAX_LENGTH,
      `설명은 ${DESCRIPTION_MAX_LENGTH}자 이하로 입력해 주세요.`
    ),
  icon: z.enum(["sparkles", "file", "briefcase", "book", "code", "mail"]),
  badge: z
    .string()
    .trim()
    .max(BADGE_MAX_LENGTH, `배지는 ${BADGE_MAX_LENGTH}자 이하로 입력해 주세요.`),
  featured: z.boolean(),
});

type AddLinkFormValues = z.infer<typeof addLinkSchema>;

const DEFAULT_VALUES: AddLinkFormValues = {
  title: "",
  url: "",
  description: "",
  icon: "sparkles",
  badge: "",
  featured: false,
};

const ICON_OPTIONS: {
  value: ProfileLink["icon"];
  label: string;
}[] = [
  { value: "sparkles", label: "대표" },
  { value: "file", label: "문서" },
  { value: "briefcase", label: "작업" },
  { value: "book", label: "글" },
  { value: "code", label: "코드" },
  { value: "mail", label: "연락" },
];

function renderIconPreview(icon: ProfileLink["icon"]) {
  switch (icon) {
    case "sparkles":
      return <SparklesIcon className="h-4 w-4" />;
    case "book":
      return <BlogIcon className="h-4 w-4" />;
    case "briefcase":
      return <BriefcaseIcon className="h-4 w-4" />;
    case "code":
      return <CodeIcon className="h-4 w-4" />;
    case "mail":
      return <MailIcon className="h-4 w-4" />;
    case "file":
      return <FileIcon className="h-4 w-4" />;
  }
}

function createLinkId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `link-${crypto.randomUUID()}`;
  }
  return `link-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function AddLinkDialog({ onAddLink, className }: AddLinkDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddLinkFormValues>({
    resolver: zodResolver(addLinkSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: true,
  });

  const watchedTitle = useWatch({ control, name: "title", defaultValue: "" });
  const watchedDescription = useWatch({
    control,
    name: "description",
    defaultValue: "",
  });
  const watchedBadge = useWatch({ control, name: "badge", defaultValue: "" });

  const errorCount = Object.values(errors).filter(Boolean).length;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      reset(DEFAULT_VALUES);
      setSaveError(null);
      setIsSaving(false);
    }
  };

  const onSubmit = async (values: AddLinkFormValues) => {
    setSaveError(null);
    setIsSaving(true);

    try {
      const firestoreId = await addLinkToFirestore({
        title: values.title,
        url: values.url,
      });

      const newLink: ProfileLink = {
        id: firestoreId || createLinkId(),
        title: values.title,
        description: values.description || "새로 추가된 링크입니다.",
        url: values.url,
        icon: values.icon,
        color: "surface",
        featured: values.featured || undefined,
        badge: values.badge ? values.badge.toUpperCase() : undefined,
      };

      onAddLink(newLink);
      handleOpenChange(false);
    } catch (error) {
      console.error("Failed to save link to Firestore:", error);
      setSaveError(
        "링크를 Firestore에 저장하지 못했습니다. 잠시 후 다시 시도해 주세요."
      );
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        className={cn(
          "ph-btn-primary ph-focus inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[13px] font-bold",
          className
        )}
      >
        <PlusIcon className="h-3.5 w-3.5" />
        <span>링크 추가</span>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>새 링크 추가</DialogTitle>
          <DialogDescription>
            추가한 링크는 Firestore(users/anonymous/links)에 저장됩니다.
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
          noValidate
        >
          {saveError ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-destructive/30 bg-accent-red-soft px-3 py-2.5 text-[13px] font-medium text-destructive"
            >
              <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{saveError}</span>
            </div>
          ) : null}

          {errorCount > 0 ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-md border border-destructive/30 bg-accent-red-soft px-3 py-2.5 text-[13px] font-medium text-destructive"
            >
              <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
              <span>입력 내용을 확인해 주세요. ({errorCount}개 항목 오류)</span>
            </div>
          ) : null}

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="link-title">
                제목 <span className="text-destructive">*</span>
              </Label>
              <span className="font-mono text-[11px] text-mute">
                {watchedTitle.trim().length}/{TITLE_MAX_LENGTH}
              </span>
            </div>
            <Input
              id="link-title"
              placeholder="예: 포트폴리오 & 프로젝트 아카이브"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "link-title-error" : undefined}
              autoFocus
              {...register("title")}
            />
            {errors.title?.message ? (
              <p
                id="link-title-error"
                className="text-[12px] font-medium text-destructive"
              >
                {errors.title.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="link-url">
              주소 (url) <span className="text-destructive">*</span>
            </Label>
            <Input
              id="link-url"
              type="url"
              placeholder="https://example.com 또는 mailto:..."
              aria-invalid={Boolean(errors.url)}
              aria-describedby={errors.url ? "link-url-error" : undefined}
              {...register("url")}
            />
            {errors.url?.message ? (
              <p
                id="link-url-error"
                className="text-[12px] font-medium text-destructive"
              >
                {errors.url.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="link-description">한 줄 설명</Label>
              <span className="font-mono text-[11px] text-mute">
                {watchedDescription.trim().length}/{DESCRIPTION_MAX_LENGTH}
              </span>
            </div>
            <Input
              id="link-description"
              placeholder="링크에 대한 간단한 설명을 입력하세요."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "link-description-error" : undefined
              }
              {...register("description")}
            />
            {errors.description?.message ? (
              <p
                id="link-description-error"
                className="text-[12px] font-medium text-destructive"
              >
                {errors.description.message}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>아이콘</Label>
            <Controller
              name="icon"
              control={control}
              render={({ field }) => (
                <div
                  role="radiogroup"
                  aria-label="아이콘 선택"
                  className="grid grid-cols-3 gap-2 sm:grid-cols-6"
                >
                  {ICON_OPTIONS.map((option) => {
                    const selected = field.value === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => field.onChange(option.value)}
                        className={cn(
                          "ph-focus flex cursor-pointer flex-col items-center justify-center gap-1 rounded-md border px-2 py-2 text-[11px] font-medium transition-colors",
                          selected
                            ? "border-ink bg-surface-soft text-ink"
                            : "border-hairline bg-canvas text-mute hover:border-stone hover:text-ink"
                        )}
                      >
                        {renderIconPreview(option.value)}
                        <span>{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="link-badge">배지 (선택)</Label>
                <span className="font-mono text-[11px] text-mute">
                  {watchedBadge.trim().length}/{BADGE_MAX_LENGTH}
                </span>
              </div>
              <Input
                id="link-badge"
                placeholder="예: NEW"
                aria-invalid={Boolean(errors.badge)}
                aria-describedby={errors.badge ? "link-badge-error" : undefined}
                {...register("badge")}
              />
              {errors.badge?.message ? (
                <p
                  id="link-badge-error"
                  className="text-[12px] font-medium text-destructive"
                >
                  {errors.badge.message}
                </p>
              ) : null}
            </div>

            <label className="ph-focus flex h-10 cursor-pointer items-center gap-2 rounded-md border border-hairline bg-canvas px-3 text-[13px] font-medium text-ink select-none hover:border-stone">
              <input
                type="checkbox"
                className="h-4 w-4 accent-ink"
                {...register("featured")}
              />
              <span>대표 링크로 넓게 표시</span>
            </label>
          </div>

          <DialogFooter>
            <DialogClose
              disabled={isSaving}
              className="ph-btn-secondary ph-focus inline-flex h-9 cursor-pointer items-center justify-center px-4 text-[13px] font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              취소
            </DialogClose>
            <button
              type="submit"
              disabled={isSaving}
              className="ph-btn-primary ph-focus inline-flex h-9 cursor-pointer items-center justify-center px-4 text-[13px] font-bold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "저장 중..." : "추가하기"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
