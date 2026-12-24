import Image from "next/image";
import type {projects} from "@/lib/projects";

const medicalCodesScreens = [
    ["achi-main", "АКМІ procedure classifications"],
    ["idc-10-main", "МКХ-10 diagnosis classifications"],
    ["achi-bookmarks", "Saved medical codes"],
];

export function ProjectPreview({project, sizes}: {project: (typeof projects)[number]; sizes: string}) {
    return (
        <div className="flex aspect-[2/1] items-center justify-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02]">
            {project.image ? (
                <Image src={project.image} alt={`${project.title} preview`} width={project.width} height={project.height}
                    sizes={sizes} className="h-full w-full object-cover object-top" />
            ) : (
                <div className="flex h-full items-center justify-center gap-[4%] px-6 py-[5%]">
                    {medicalCodesScreens.map(([image, alt]) => (
                        <Image key={image} src={`/images/apps/medical-codes/${image}.webp`} alt={alt}
                            width={1242} height={2688} sizes="88px" className="h-full w-auto min-w-0 rounded-lg object-contain shadow-sm" />
                    ))}
                </div>
            )}
        </div>
    );
}
