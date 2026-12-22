import { Avatar } from "@heroui/react";
import { FiUser } from "react-icons/fi";

export default function ProfileAvatar({ name, image, size = "sm", largePreview = false }: {
  name?: string | null;
  image?: string | null;
  size?: "sm" | "md" | "lg";
  largePreview?: boolean;
}) {
  const initials = name?.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
  return (
    <Avatar size={size} className={`shrink-0 overflow-hidden rounded-full bg-green-700 ${largePreview ? "size-36 lg:size-48" : ""}`}>
      {image && <Avatar.Image src={image} alt={name || "Profile"} className="size-full object-cover" />}
      <Avatar.Fallback className={`rounded-full bg-green-700 font-semibold text-white ${largePreview ? "text-4xl" : ""}`}>
        {initials || <FiUser className={largePreview ? "size-12" : "size-4"} aria-hidden />}
      </Avatar.Fallback>
    </Avatar>
  );
}
