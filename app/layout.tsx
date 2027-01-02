import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Code_Pro, Geist } from "next/font/google";
import { profileData } from "@/data/profile";
import { FirebaseAnalytics } from "@/components/firebase-analytics";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${profileData.name} | 마이링크`,
  description: profileData.bio,
  openGraph: {
    title: `${profileData.name} | 마이링크`,
    description: profileData.bio,
    type: "profile",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary",
    title: `${profileData.name} | 마이링크`,
    description: profileData.bio,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={cn("h-full", "antialiased", ibmPlexSans.variable, sourceCodePro.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink overflow-x-clip">
        <FirebaseAnalytics />
        {children}
      </body>
    </html>
  );
}
