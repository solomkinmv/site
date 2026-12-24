import Link from 'next/link';
import type {Metadata} from 'next';

export const metadata: Metadata = {
    title: 'Page Not Found',
    robots: {index: false, follow: true},
    alternates: {canonical: null},
};

export default function NotFound() {
    return (
        <main id="main-content" tabIndex={-1} className="site-shell flex-1 py-16 sm:py-24">
            <p className="page-kicker">404</p>
            <h1 className="mt-4 font-display text-5xl tracking-tight sm:text-6xl">Page not found</h1>
            <p className="mt-5 text-lg text-muted-foreground">This page may have moved, or the link has a typo.</p>
            <div className="mt-6 flex flex-wrap gap-x-6 text-sm text-highlight">
                <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Go to the homepage</Link>
                <Link href="/posts" className="inline-flex min-h-11 items-center underline underline-offset-4">Read the blog</Link>
            </div>
        </main>
    );
}
