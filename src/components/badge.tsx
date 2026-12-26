import type { Work } from "@/data/work";

export function Badge({ work }: { work: Work }) {
  return <em className={work.label === "Discord bot" ? "badge bot" : "badge"}>{work.label}</em>;
}
