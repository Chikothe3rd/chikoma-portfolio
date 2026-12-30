import type { Metadata } from "next";
import { STORY } from "@/data/cv";
import { ME } from "@/data/site";

export const metadata: Metadata = { title: "Experience", description: "How Chikoma Sakala went from volunteer web developer to computing graduate, step by step." };

export default function Experience() {
  return (
    <main id="main">
      <h1>My story so far</h1>
      <ol className="story">
        {STORY.map((step) => (
          <li key={step.title}>
            <p className="when">{step.when}</p>
            <div><h2>{step.title}</h2><p className="role">{step.role}<span>{step.place}</span></p><p>{step.what}</p></div>
          </li>
        ))}
        <li className="next"><p className="when">Next</p><div><h2>A graduate role in software engineering</h2><p>I can work at sites across Zambia. <a href={ME.cv}>Read my full CV</a>.</p></div></li>
      </ol>
    </main>
  );
}
