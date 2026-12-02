"use client";
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="route-state" role="alert"><span className="m-kicker">✳ &nbsp; SOMETHING WENT WRONG</span><h1>Let’s try that again<span className="lime">.</span></h1><p>We couldn’t load this page. Your search hasn’t been submitted.</p><button className="m-button" onClick={reset}>Try again ↗</button></main>;
}
