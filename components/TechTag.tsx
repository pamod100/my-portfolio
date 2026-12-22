import Image from "next/image";
import { technologyLogo } from "@/lib/technology";

export function TechTag({ name }: { name: string }) {
  const logo = technologyLogo(name);
  return <span className="tag">{logo && <Image src={logo} alt="" width={18} height={18} />} {name}</span>;
}
