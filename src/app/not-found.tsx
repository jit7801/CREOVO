import Link from "next/link";
export default function NotFound() {
  return <main className="route-state"><span className="m-kicker">✳ &nbsp; PAGE NOT FOUND / 404</span><h1>Off the beaten<br/><em>creative path.</em></h1><p>We couldn’t find that page. There’s more to explore.</p><Link className="m-button" href="/">Back to CREOVO ↗</Link></main>;
}
