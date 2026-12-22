"use client";

import Image from "next/image";
import { useWorkFilter } from "@/components/WorkFilter";
import { projects, skills, type Skill } from "@/data/portfolio";

function Logo({ skill }: { skill: Skill }) {
  return (
    <>
      <Image src={`/skills/${skill.logo}.svg`} alt="" width={56} height={56} />
      <span className="skill-name">{skill.name}</span>
    </>
  );
}

export default function Skills() {
  const { setFilter } = useWorkFilter();

  const showProjects = (skill: string) => {
    setFilter(skill);
    document.getElementById("projects")?.scrollIntoView();
  };

  return (
    <ul className="skill-row">
      {skills.map((skill) => (
        <li key={skill.name} style={{ "--glow": skill.color } as React.CSSProperties}>
          {projects.some((project) => project.tags.includes(skill.name)) ? (
            <button
              type="button"
              className="skill"
              title={`See projects using ${skill.name}`}
              onClick={() => showProjects(skill.name)}
            >
              <Logo skill={skill} />
            </button>
          ) : (
            <span className="skill"><Logo skill={skill} /></span>
          )}
        </li>
      ))}
    </ul>
  );
}
