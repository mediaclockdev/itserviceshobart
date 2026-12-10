import Image from "next/image";

/** Background photo and overlay for a hero. The hero must be `relative`, with its content `relative` too. */
export default function HeroImage({
  src = "/assets/images/shared/team/team-hobart.webp",
  alt = "The IT Services Hobart team at our Hobart office",
}: { src?: string; alt?: string }) {
  return (
    <>
      <Image src={src} alt={alt} fill priority sizes="100vw" className="object-cover object-[50%_45%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-ink/70 via-ink/45 to-ink/70" />
    </>
  );
}
