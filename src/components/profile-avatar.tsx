import { Avatar } from "@heroui/react";
import { FiUser } from "react-icons/fi";

export default function ProfileAvatar({ name, image, size = "sm" }: {
  name?: string | null;
  image?: string | null;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name?.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
  return (
    <Avatar size={size} className="shrink-0 rounded-full bg-green-700">
      {image && <Avatar.Image src={image} alt={name || "Profile"} className="object-cover" />}
      <Avatar.Fallback className="rounded-full bg-green-700 font-semibold text-white">
        {initials || <FiUser className="size-4" aria-hidden />}
      </Avatar.Fallback>
    </Avatar>
  );
}
