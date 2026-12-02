
import type { CSSProperties } from "react";
import type { Skill } from "@/data/skills";
import "./SkillCard.css";

type SkillCardProps = {
  skill: Skill;
};

export default function SkillCard({
  skill,
}: SkillCardProps) {
  return (
    <div
      className="skill-card"
      style={
        {
          "--skill-color": skill.color,
        } as CSSProperties
      }
    >
      <div className="skill-icon-container">
      <i
        className={`devicon-${skill.icon}-${
          skill.icon === "express" ? "original" : "plain"
        } colored skill-icon`}
        aria-hidden="true"
      />
      </div>

      <span className="skill-name">
        {skill.name}
      </span>
    </div>
  );
}
