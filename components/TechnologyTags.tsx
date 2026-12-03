import Image from "next/image";
import { TECHNOLOGY_ICONS, type Technology } from "@/lib/content";

export function TechnologyIcon({ icon }: { icon: string }) {
  return (
    <Image
      className="tech-icon"
      src={`/technologies/${icon}.svg`}
      alt=""
      width={30}
      height={30}
      unoptimized
    />
  );
}

export default function TechnologyTags({ names }: { names: readonly Technology[] }) {
  return (
    <div className="tags">
      {names.map((name) => (
        <span className="chip" key={name}>
          <TechnologyIcon icon={TECHNOLOGY_ICONS[name]} />
          {name}
        </span>
      ))}
    </div>
  );
}
