/** Background video and overlay for a hero. The hero must be `relative`, with its content `relative` too. */
export default function HeroVideo({ src = "/assets/videos/hero-bg.mp4", overlay = true }: { src?: string; overlay?: boolean }) {
  return (
    <>
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover object-bottom motion-reduce:hidden"
      >
        <source src={src} type="video/mp4" />
      </video>
      {overlay && <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-ink/50 via-ink/15 to-ink/50" />}
    </>
  );
}
