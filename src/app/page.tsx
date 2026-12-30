import Link from "next/link";
import Snippet from "@/components/Snippet";
import Tabs from "@/components/Tabs";
import { ME, ROLES } from "@/data/site";

const person = {
  "@context": "https://schema.org", "@type": "Person", name: ME.name, jobTitle: "Software Engineer", url: ME.url,
  address: { "@type": "PostalAddress", addressLocality: "Lusaka", addressCountry: "ZM" }, sameAs: [ME.github, ME.linkedin],
};

export default function Home() {
  return (
    <main id="main" className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <h1>Hi, I’m Chikoma, a computing graduate in Lusaka, Zambia.</h1>
      <Tabs label="What I do" className="roles" tabs={ROLES.map((role) => ({
        name: role.name,
        content: <><p>{role.proof}</p><p><Link href={role.href}>{role.link}</Link></p><Snippet code={role.code} output={role.output} /></>,
      }))} />
      <p className="actions"><a className="button" href={ME.cv}>Read my CV</a><span className="open">Open to graduate roles across Zambia</span></p>
    </main>
  );
}
