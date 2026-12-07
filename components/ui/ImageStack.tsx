import Image from "next/image";
import { cn } from "@/lib/cn";

type ImageStackProps = {
  images: { src: string; alt: string }[];
  active: number;
  sizes: string;
  className?: string;
};

/** Stacks images in one frame and shows the active one. Set the frame's size with `className`. */
export default function ImageStack({ images, active, sizes, className }: ImageStackProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className={cn("object-cover transition-[opacity,visibility,scale] duration-700 ease-[cubic-bezier(.22,.61,.36,1)]", i !== active && "invisible scale-[1.045] opacity-0")}
        />
      ))}
    </div>
  );
}
