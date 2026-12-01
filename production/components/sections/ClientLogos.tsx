import Image from "next/image";
import { clientLogos } from "@/content/home";

export default function ClientLogos() {
  if (!clientLogos.length) return null;

  return (
    <div className="shell-content mt-heading">
      <h3 className="heading-label text-fog">Trusted by businesses we have worked with</h3>
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {clientLogos.map((logo) => (
          <li key={logo.src} className="rounded-card border border-white/15 bg-white/5 p-5">
            <div className="relative h-16">
              <Image src={logo.src} alt={logo.alt} fill sizes="240px" className="object-contain" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
