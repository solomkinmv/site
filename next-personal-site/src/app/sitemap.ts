import type {MetadataRoute} from "next";
import {getPostsMeta} from "@/lib/posts";
import {projects} from "@/lib/projects";
import {siteUrl} from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = await getPostsMeta();
    const tags = [...new Set(posts.flatMap(post => post.tags))];

    return [
        {url: siteUrl},
        {url: `${siteUrl}/posts`, lastModified: posts[0]?.date},
        {url: `${siteUrl}/leetcode-tree-visualizer`},
        ...projects.map(project => ({url: `${siteUrl}${project.href}`})),
        ...posts.map(post => ({url: `${siteUrl}/posts/${post.id}`, lastModified: post.date})),
        ...tags.map(tag => ({
            url: `${siteUrl}/tags/${tag}`,
            lastModified: posts.find(post => post.tags.includes(tag))?.date,
        })),
    ];
}
