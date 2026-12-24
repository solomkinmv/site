import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {ArrowDown, ArrowRight, ArrowUpRight} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card, CardContent} from "@/components/ui/card";
import ListItem from "@/components/blog/ListItem";
import {getPostsMeta} from "@/lib/posts";
import {projects} from "@/lib/projects";
import {author, profiles, siteUrl} from "@/lib/site";
import {cn} from "@/lib/utils";
import {JsonLd} from "@/components/json-ld";
import {ProjectPreview} from "@/components/project-preview";

const title = "Maksym Solomkin — Software Engineer & App Developer";
const description = "Maksym Solomkin is a software engineer who builds distributed backend systems and apps such as Polidict, Trailframe, and Hotkys. Projects and notes on AWS, Java, and TypeScript.";

export const metadata: Metadata = {
    title,
    description,
    alternates: {canonical: "/"},
    openGraph: {type: "website", siteName: "Maksym Solomkin", locale: "en_US", title, description, url: "/", images: ["/opengraph-image.png"]},
};

const jsonLd = {
    "@graph": [
        {
            ...author,
            jobTitle: "Software Engineer",
            image: `${siteUrl}/images/maksym-portrait-2026-10-02.webp`,
            sameAs: Object.values(profiles),
        },
        {"@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Maksym Solomkin", inLanguage: "en", publisher: {"@id": author["@id"]}},
        {"@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: title, description, mainEntity: {"@id": author["@id"]}},
    ],
};

export default async function HomePage() {
    const posts = await getPostsMeta();

    return (
        <>
            <JsonLd data={jsonLd} />
            <section className="grid items-center gap-10 pb-16 pt-4 sm:pb-20 sm:pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.58fr)] md:gap-12" aria-labelledby="intro">
                <div className="min-w-0">
                    <p className="page-kicker flex items-center gap-3">
                        <span className="h-px w-8 bg-brand" aria-hidden="true" />
                        Software engineer
                    </p>
                    <h1 id="intro" className="mt-6 font-display text-[clamp(min(3.5rem,15vw),8.5vw,6.5rem)] leading-[1.05] tracking-[-0.045em]">
                        Maksym <span className="italic">Solomkin.</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
                        I build distributed backend systems, and apps and tools of my own.
                        This is where I share them and what I learn along the way.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm sm:gap-x-6">
                        <Button asChild className="h-auto min-h-11 whitespace-normal rounded-full bg-brand px-5 py-2 text-center text-brand-foreground shadow-none hover:bg-brand/85">
                            <a href="#projects">Explore my work <ArrowDown aria-hidden="true" /></a>
                        </Button>
                        <Link href={profiles.github} className="inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
                            GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                        <Link href={profiles.linkedin} className="inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
                            LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
                <figure className="mx-auto w-full max-w-64 rotate-[-2deg] rounded-sm border border-foreground/20 bg-card p-3 shadow-sm md:mx-0 md:max-w-80 md:justify-self-end">
                    <Image src="/images/maksym-portrait-2026-10-02.webp" alt="Illustrated portrait of Maksym Solomkin"
                        width={960} height={960} sizes="(max-width: 767px) 232px, 296px" preload
                        className="aspect-square h-auto w-full rounded-[1px] border border-foreground/10" />
                </figure>
            </section>

            <section id="projects" className="scroll-mt-8 border-t pt-8" aria-labelledby="projects-title">
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h2 id="projects-title" className="font-display text-3xl tracking-tight">Selected projects</h2>
                    <span className="page-kicker" aria-hidden="true">01 / Work</span>
                </div>
                <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                    {projects.map((project, index) => {
                        const featured = index === 0;
                        return (
                            <Card key={project.id} id={project.id} className={cn(
                                "group gap-5 rounded-none border-0 bg-transparent py-0 shadow-none",
                                featured && "sm:col-span-2 md:grid md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:items-center md:gap-8",
                            )}>
                                <Link href={project.href} aria-label={`About ${project.title}`} className="block overflow-hidden rounded-xl border bg-muted">
                                    <ProjectPreview project={project} sizes={featured ? "(max-width: 767px) 100vw, 600px" : "(max-width: 639px) 100vw, 464px"} />
                                </Link>
                                <CardContent className="px-0">
                                    <p className="page-kicker mb-2">{project.category}</p>
                                    <h3 className={cn("font-semibold tracking-tight", featured ? "text-2xl" : "text-xl")}>
                                        <Link href={project.href} className="inline-flex items-center gap-2 transition-colors hover:text-highlight">
                                            {project.title} <ArrowRight className="size-4 text-muted-foreground transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                                        </Link>
                                    </h3>
                                    <p className={cn("mt-2 leading-7 text-muted-foreground", featured ? "text-base" : "text-sm")}>{project.description}</p>
                                    <div className="mt-2 flex flex-wrap gap-x-5 text-xs text-muted-foreground">
                                        <Link href={project.href} className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:text-foreground hover:underline">
                                            About the project <ArrowRight className="size-3" aria-hidden="true" />
                                        </Link>
                                        <Link href={project.appUrl} className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:text-foreground hover:underline">
                                            {project.action} <ArrowUpRight className="size-3" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </section>

            {posts.length > 0 && (
                <section className="mt-16 border-t pt-8 sm:mt-20" aria-labelledby="writing-title">
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h2 id="writing-title" className="font-display text-3xl tracking-tight">Recent writing</h2>
                        <span className="page-kicker" aria-hidden="true">02 / Writing</span>
                    </div>
                    <ul className="list-none divide-y p-0">
                        {posts.slice(0, 3).map(post => <ListItem key={post.id} post={post} />)}
                    </ul>
                    <Link href="/posts" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                        All posts <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </section>
            )}

            <section id="connect" className="mt-16 flex flex-col items-start justify-between gap-6 border-t pt-10 sm:mt-20 sm:flex-row sm:items-center" aria-labelledby="connect-title">
                <div>
                    <h2 id="connect-title" className="font-display text-4xl tracking-tight">Let’s connect.</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Find me on GitHub, LinkedIn, or around the web.</p>
                </div>
                <Button asChild className="h-auto min-h-11 whitespace-normal rounded-full bg-brand px-5 py-2 text-center text-brand-foreground hover:bg-brand/85">
                    <Link href={profiles.linkedin}>Say hello on LinkedIn <ArrowUpRight aria-hidden="true" /></Link>
                </Button>
            </section>
        </>
    );
}
