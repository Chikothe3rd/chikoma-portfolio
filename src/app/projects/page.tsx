import type { Metadata } from "next";
import Image from "next/image";
import Tabs from "@/components/Tabs";
import { GROUPS } from "@/data/projects";
import { ME } from "@/data/site";

export const metadata: Metadata = { title: "Projects", description: "Seventeen projects by Chikoma Sakala, with live versions and public code." };

export default function Projects() {
  return (
    <main id="main">
      <h1>Projects</h1>
      <p className="lead">Try them, then read the code. Many were built with help from an AI assistant, and the READMEs say so.</p>
      <Tabs label="Kinds of project" className="bar" tabs={GROUPS.map((group) => ({
        name: group.name,
        content: (
          <ul className="projects">
            {group.projects.map((p, i) => (
              <li key={p.id}>
                {p.terminal ? <pre>{p.terminal}</pre> : <Image src={`/shots/${p.id}.webp`} width={1000} height={625} sizes="(max-width: 760px) 100vw, 520px" alt={`Screenshot of ${p.name}`} priority={i === 0} />}
                <h2>{p.name}</h2>
                <p>{p.what}</p>
                <p className="quiet">{p.built}</p>
                <p className="links">{p.live && <a href={p.live} aria-label={`Try ${p.name}`}>Try it</a>}<a href={p.code} aria-label={`Code for ${p.name}`}>Code</a></p>
              </li>
            ))}
          </ul>
        ),
      }))} />
      <p><a href={ME.github}>More on GitHub</a></p>
    </main>
  );
}
