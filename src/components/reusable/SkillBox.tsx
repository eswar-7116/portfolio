import type { Skill } from "@/types/skill";
import Image from "next/image";
import React from "react";

type SkillBoxProps = { skill: Skill } & React.LiHTMLAttributes<HTMLLIElement>;

export default function SkillBox({ skill, ...props }: SkillBoxProps) {
  return (
    <li
      {...props}
      className="flex items-center gap-2 px-4 py-2 rounded-full border transition-colors duration-300 group bg-foreground/3 border-foreground/10 text-foreground/70 hover:border-accent/30 hover:text-foreground"
    >
      <div className="size-6 rounded-md bg-white/10 flex items-center justify-center p-1 group-hover:bg-white/20 transition-colors">
        <Image
          src={skill.iconURL}
          alt=""
          height={16}
          width={16}
          className={`size-4 opacity-90 group-hover:opacity-100 transition-opacity ${skill.iconClassName ?? ""}`}
        />
      </div>
      <span className="text-sm font-mono">{skill.title}</span>
    </li>
  );
}
