import Link from "next/link";
export default function NotFound() {
  return <main id="main"><h1>That page isn’t here</h1><p className="lead">It may have moved. <Link href="/">Go to the home page</Link>.</p></main>;
}
