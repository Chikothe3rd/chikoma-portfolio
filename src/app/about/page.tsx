import type { Metadata } from "next";
import Tabs from "@/components/Tabs";
import { AI_SKILLS, CERTIFICATES, RECOGNITION, SKILLS, SOFT_SKILLS } from "@/data/cv";

export const metadata: Metadata = { title: "Skills", description: "Skills, certificates and recognition of Chikoma Sakala." };

const List = ({ items }: { items: { name: string; from: string }[] }) => <dl>{items.map((i) => <div key={i.name}><dt>{i.name}</dt><dd>{i.from}</dd></div>)}</dl>;

const skills = (items: { name: string; items: string }[]) => <List items={items.map((s) => ({ name: s.name, from: s.items }))} />;

export default function About() {
  return (
    <main id="main">
      <h1>Skills</h1>
      <Tabs label="Skills and qualifications" className="bar" tabs={[
        { name: "Technical", content: skills(SKILLS) },
        { name: "AI", content: skills(AI_SKILLS) },
        { name: "Soft skills", content: skills(SOFT_SKILLS) },
        { name: "Certificates", content: <List items={CERTIFICATES} /> },
        { name: "Recognition", content: <List items={RECOGNITION} /> },
      ]} />
    </main>
  );
}
