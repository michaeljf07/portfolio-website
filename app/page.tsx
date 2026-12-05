import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { education } from "@/app/components/about/education-data";
import { experienceData } from "@/app/components/experience/experience-data";
import ExperienceRow from "@/app/components/experience/Experience";
import LastPlayed from "@/app/components/LastPlayed";

const labelClass = "text-md text-text-muted mb-1";
const VISIBLE_EXPERIENCES = 5;

export default function Home() {
    const shownExperience = experienceData.slice(0, VISIBLE_EXPERIENCES);
    const hiddenExperience = experienceData.slice(VISIBLE_EXPERIENCES);

    return (
        <div className="grid h-full content-start gap-12 md:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)] md:grid-rows-[minmax(0,1fr)] md:gap-[clamp(32px,5vw,88px)]">
            <section
                aria-labelledby="about-title"
                className="grid items-start gap-6 sm:grid-cols-[clamp(140px,15vw,240px)_minmax(0,1fr)]">
                <div className="grid w-full max-w-[260px] gap-3 mx-auto sm:mx-0">
                    <div className="relative aspect-4/5 w-full overflow-hidden rounded-sm border border-border">
                        <Image
                            src="/headshots/headshot4.png"
                            alt="Michael Ferreira"
                            fill
                            priority
                            sizes="(min-width: 640px) 240px, 260px"
                            className="object-cover"
                        />
                    </div>
                    <Suspense>
                        <LastPlayed />
                    </Suspense>
                </div>

                <div className="grid gap-y-4 min-w-0 max-w-[62ch]">
                    <div className="col-span-2">
                        <h2 id="about-title" className={labelClass}>
                            about
                        </h2>
                        <div className="space-y-3 text-sm leading-relaxed text-text/90">
                            <p>
                                I study computer science at the{" "}
                                <b>University of Waterloo</b> alongside a
                                business degree at{" "}
                                <b>Wilfrid Laurier University</b>. I&apos;m
                                working on{" "}
                                <Link
                                    href="https://reviewmytherapy.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold underline underline-offset-4">
                                    Review My Therapy
                                </Link>
                                .
                                {/* , and in January I&apos;m joining{" "}
                                <Link
                                    href="https://www.alpha-sense.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-bold underline underline-offset-4">
                                    AlphaSense
                                </Link>{" "}
                                in New York. */}
                            </p>
                            <p>
                                When I&apos;m not in the terminal, you&apos;ll
                                find me at the gym or reading a book. I&apos;m
                                always looking for interesting problems to fix
                                and people to collaborate with.
                            </p>
                        </div>
                    </div>

                    <div className="col-span-2">
                        <dt className={labelClass}>education</dt>
                        <dd className="flex flex-wrap gap-x-6 gap-y-1.5">
                            {education.map((edu) => (
                                <span
                                    key={edu.school}
                                    className="flex items-center gap-2 text-sm text-text/90">
                                    <Image
                                        src={edu.logo}
                                        alt=""
                                        width={32}
                                        height={32}
                                        className="object-contain"
                                    />
                                    {edu.degree}, {edu.alt}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className={labelClass}>based in</dt>
                        <dd className="text-sm text-text/90">
                            Toronto / Waterloo
                        </dd>
                    </div>
                </div>
            </section>

            <section
                aria-labelledby="experience-title"
                className="scroll-area md:min-h-0 md:overflow-y-auto">
                <h2 id="experience-title" className={labelClass}>
                    experience
                </h2>
                <ol className="grid gap-2">
                    {shownExperience.map((exp) => (
                        <ExperienceRow
                            key={`${exp.company}-${exp.title}`}
                            exp={exp}
                        />
                    ))}
                </ol>

                {hiddenExperience.length > 0 && (
                    <details className="group mt-2">
                        <summary className="w-fit cursor-pointer list-none text-xs text-text-muted hover:text-text [&::-webkit-details-marker]:hidden">
                            <span className="group-open:hidden">
                                + {hiddenExperience.length} more
                            </span>
                            <span className="hidden group-open:inline">
                                show less
                            </span>
                        </summary>
                        <ol className="mt-2 grid gap-2">
                            {hiddenExperience.map((exp) => (
                                <ExperienceRow
                                    key={`${exp.company}-${exp.title}`}
                                    exp={exp}
                                />
                            ))}
                        </ol>
                    </details>
                )}
            </section>
        </div>
    );
}
