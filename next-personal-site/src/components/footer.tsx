import React from 'react';
import Link from "next/link";
import {profiles} from "@/lib/site";
import {ThemeToggle} from "@/components/ui/theme-toggle";

export const Footer = () => {
    return (
        <footer className="site-shell mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t py-6 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Maksym Solomkin</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <nav aria-label="Social links" className="flex flex-wrap gap-x-5">
                    <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground" href={profiles.github}>
                        GitHub
                    </Link>
                    <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground" href={profiles.linkedin}>
                        LinkedIn
                    </Link>
                    <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground" href={profiles.twitter}>
                        Twitter
                    </Link>
                    <Link className="inline-flex min-h-11 items-center transition-colors hover:text-foreground" href={profiles.mastodon} rel="me">
                        Mastodon
                    </Link>
                </nav>
                <ThemeToggle />
            </div>
        </footer>
    );
};
