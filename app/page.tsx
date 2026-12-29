import { ProfilePageClient } from "@/components/ProfilePageClient";
import { profileData } from "@/data/profile";

export default function Home() {
  return <ProfilePageClient profile={profileData} />;
}
