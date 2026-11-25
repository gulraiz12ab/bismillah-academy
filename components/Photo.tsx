import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { images, type ImageKey } from "@/lib/images";
import Logo from "./Logo";

const extensions = [".jpg", ".jpeg", ".png", ".webp"];

function findImage(base: string) {
  for (const ext of extensions) {
    if (existsSync(path.join(process.cwd(), "public", "images", base + ext))) {
      return `/images/${base}${ext}`;
    }
  }
  return null;
}

/** A photo slot. Shows a branded placeholder until the image file is added. */
export default function Photo({
  name,
  ratio,
  className = "",
  sizes = "100vw",
  priority = false,
  caption,
}: {
  name: ImageKey;
  ratio?: string | false;
  className?: string;
  sizes?: string;
  priority?: boolean;
  caption?: string;
}) {
  const image = images[name];
  const src = findImage(image.file);
  const aspect = ratio === false ? undefined : (ratio ?? image.ratio);

  return (
    <figure className={`photo ${className}`} style={aspect ? { aspectRatio: aspect } : undefined}>
      {src ? (
        <Image src={src} alt={image.alt} fill sizes={sizes} priority={priority} />
      ) : (
        <div className="photo-ph" role="img" aria-label={image.alt}>
          <Logo size={72} decorative className="photo-ph-mark" />
          {process.env.NODE_ENV === "development" && (
            <code>public/images/{image.file}.jpg</code>
          )}
        </div>
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
