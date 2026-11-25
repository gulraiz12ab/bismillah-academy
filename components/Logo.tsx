import Image from "next/image";
import logo from "@/public/brand/logo.png";

export default function Logo({
  size = 56,
  className,
  priority = false,
  decorative = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  return (
    <Image
      src={logo}
      alt={decorative ? "" : "Bismillah Educational Complex logo"}
      width={size}
      height={size}
      className={className}
      priority={priority}
    />
  );
}
