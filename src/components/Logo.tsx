import Image from "next/image";
import logoImg from "@/assets/logo.png";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

const sizes = {
  sm: "h-7 w-auto",
  md: "h-9 w-auto",
  lg: "h-12 w-auto",
};

export function Logo({ size = "md", className = "", priority = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={logoImg}
        alt="DAM Craft Events"
        priority={priority}
        className={`block ${sizes[size]} translate-y-[1px] dark:invert`}
      />
    </span>
  );
}
