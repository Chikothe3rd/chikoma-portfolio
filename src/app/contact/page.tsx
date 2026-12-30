import type { Metadata } from "next";
import CopyEmail from "@/components/CopyEmail";
import { ME } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Email, phone and LinkedIn for Chikoma Sakala." };

export default function Contact() {
  return (
    <main id="main">
      <h1>Talk to me about a role</h1>
      <dl>
        <div><dt>Email</dt><dd><a href={`mailto:${ME.email}`}>{ME.email}</a></dd></div>
        <div><dt>Phone</dt><dd><a href={`tel:${ME.phone.replaceAll(" ", "")}`}>{ME.phone}</a></dd></div>
        <div><dt>Online</dt><dd className="links"><a href={ME.linkedin}>LinkedIn</a><a href={ME.github}>GitHub</a><a href={ME.behance}>Behance</a></dd></div>
        <div><dt>Based in</dt><dd>Lusaka, and open to sites across Zambia</dd></div>
      </dl>
      <p className="actions"><CopyEmail /></p>
    </main>
  );
}
