"use client";

import { useState } from "react";
import { ME } from "@/data/site";

export default function CopyEmail() {
  const [note, setNote] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(ME.email);
      setNote("Copied");
    } catch {
      setNote("Your browser blocked copying");
    }
  }
  return <><button type="button" className="button" onClick={copy}>Copy email</button><span role="status">{note}</span></>;
}
