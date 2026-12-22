import { profile } from "@/data/portfolio";

export default function Brand() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <>
      <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
      {first} <span className="accent">{rest.join(" ")}</span>
    </>
  );
}
