import type {Metadata} from "next";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft, ArrowRight, ArrowUpRight} from "lucide-react";
import {Button} from "@/components/ui/button";
import {projects} from "@/lib/projects";
import {author, siteUrl} from "@/lib/site";
import {cn} from "@/lib/utils";
import {JsonLd} from "@/components/json-ld";
import {ProjectPreview} from "@/components/project-preview";

type Props = {params: Promise<{slug: string}>};

export const dynamicParams = false;

export function generateStaticParams() {
    return projects.filter(project => project.details).map(project => ({slug: project.id}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
    const {slug} = await params;
    const project = projects.find(project => project.id === slug);
    if (!project?.details) notFound();

    const {title, description} = project.details;
    return {
        title,
        description,
        alternates: {canonical: project.href},
        openGraph: {
            type: "website", title, description, url: project.href,
            images: [{url: project.image, width: project.width, height: project.height, alt: `${project.title} preview`}],
        },
        twitter: {card: "summary_large_image", title, description, images: [project.image]},
    };
}

export default async function ProjectPage({params}: Props) {
    const {slug} = await params;
    const project = projects.find(project => project.id === slug);
    if (!project?.details) notFound();

    const details = project.details;
    const pageUrl = `${siteUrl}${project.href}`;
    const jsonLd = {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: details.title,
        description: details.description,
        mainEntity: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: details.description,
            url: new URL(project.appUrl, siteUrl).href,
            image: `${siteUrl}${project.image}`,
            applicationCategory: details.applicationCategory,
            operatingSystem: details.operatingSystem,
            featureList: details.features.map(feature => feature.title),
            ...(details.gallery && {screenshot: details.gallery.map(shot => `${siteUrl}${shot.src}`)}),
            offers: {"@type": "Offer", price: "0", priceCurrency: "USD"},
            author,
        },
    };

    return (
        <article>
            <JsonLd data={jsonLd} />
            <Link href="/#projects" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="size-4" aria-hidden="true" /> All projects
            </Link>
            <header>
                <p className="page-kicker">{project.category}</p>
                <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">{project.title}</h1>
                <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted-foreground">{details.lede}</p>
                <p className="mt-4 text-sm text-muted-foreground">Built by Maksym Solomkin · {details.platform}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Button asChild className="h-11 rounded-full px-5">
                        <Link href={project.appUrl}>{project.action} <ArrowUpRight aria-hidden="true" /></Link>
                    </Button>
                    {details.links.map(link => (
                        <Link key={link.href} href={link.href} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                            {link.label} {link.href.startsWith("/")
                                ? <ArrowRight className="size-4" aria-hidden="true" />
                                : <ArrowUpRight className="size-4" aria-hidden="true" />}
                        </Link>
                    ))}
                    {project.source && (
                        <Link href={project.source} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
                            Source on GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                    )}
                </div>
            </header>

            <figure className="my-10 overflow-hidden rounded-xl border bg-muted sm:my-12">
                <Image src={project.image} alt={`${project.title} interface preview`} width={project.width} height={project.height}
                    sizes="(max-width: 1023px) 100vw, 960px" className="h-auto w-full" preload />
            </figure>

            <section className="grid gap-6 border-t py-9 sm:grid-cols-[1fr_2fr] sm:gap-12" aria-labelledby="about-title">
                <h2 id="about-title" className="font-display text-3xl tracking-tight">About the project</h2>
                <div className="space-y-4 text-base leading-8 text-muted-foreground">
                    {details.overview.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
            </section>

            {details.gallery && (
                <section className="border-t py-9" aria-labelledby="gallery-title">
                    <h2 id="gallery-title" className="font-display text-3xl tracking-tight">A closer look</h2>
                    <div className={cn("mt-7 grid gap-x-5 gap-y-8", details.gallery.length > 2 ? "grid-cols-2 md:grid-cols-4" : "sm:grid-cols-2")}>
                        {details.gallery.map(shot => {
                            const portrait = shot.height > shot.width;
                            return (
                                <figure key={shot.src}>
                                    <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height}
                                        sizes={portrait ? "(max-width: 767px) 45vw, 225px" : "(max-width: 639px) 100vw, 470px"}
                                        className={cn("h-auto w-full", !portrait && "rounded-xl border")} />
                                    <figcaption className="mt-3 text-sm text-muted-foreground">{shot.caption}</figcaption>
                                </figure>
                            );
                        })}
                    </div>
                </section>
            )}

            <section className="border-t py-9" aria-labelledby="features-title">
                <h2 id="features-title" className="font-display text-3xl tracking-tight">What it does</h2>
                <dl className="mt-7 grid gap-x-12 gap-y-7 sm:grid-cols-2">
                    {details.features.map(feature => (
                        <div key={feature.title}>
                            <dt className="font-semibold">{feature.title}</dt>
                            <dd className="mt-2 text-sm leading-7 text-muted-foreground">{feature.description}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <nav className="mt-3 border-t pt-8" aria-label="Other projects">
                <h2 className="font-display text-3xl tracking-tight">More projects</h2>
                <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-4">
                    {projects.filter(other => other.id !== project.id).map(other => (
                        <Link key={other.id} href={other.href} className="group block">
                            <div className="overflow-hidden rounded-lg border bg-muted">
                                <ProjectPreview project={other} sizes="(max-width: 767px) 45vw, 225px" />
                            </div>
                            <span className="mt-3 block text-sm font-semibold transition-colors group-hover:text-highlight">{other.title}</span>
                            <span className="mt-1 block text-xs text-muted-foreground">{other.category}</span>
                        </Link>
                    ))}
                </div>
            </nav>
        </article>
    );
}
