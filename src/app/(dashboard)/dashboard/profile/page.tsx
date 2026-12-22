import ProfileForm from "@/components/dashboard/profile-form";
import { requireUser } from "@/lib/auth-server";

export const instant = false;

export default async function ProfilePage() {
  const { user } = await requireUser("/dashboard/profile");
  return <ProfileForm key={user.id} user={user} />;
}
