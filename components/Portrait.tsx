import Image from "next/image";
import { profile } from "@/data/portfolio";
// To change the photo, replace this file with another square picture.
import photo from "@/images/profile/dp.png";

export default function Portrait() {
  return (
    <div className="portrait-frame">
      <div className="portrait">
        <Image
          src={photo}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes="(max-width: 1180px) 320px, 440px"
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
