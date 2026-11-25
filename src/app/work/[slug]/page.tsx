import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return caseStudies.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find(item => item.slug === slug);
  if (!project) notFound();
  return { title: `${project.name} | Mustopha Abdulqadir`, description: project.summary, alternates: { canonical: `/work/${slug}` }, openGraph: { title: `${project.name} | Mustopha Abdulqadir`, description: project.summary, url: `/work/${slug}` } };
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = caseStudies.find(item => item.slug === slug);
  if (!project) notFound();
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-darkBgDeep text-slate-900 dark:text-slate-100">
      <article className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <Link href="/#projects" className="text-sky-700 dark:text-sky-400 underline underline-offset-4">Back to selected work</Link>
        <p className="mt-12 text-sm font-semibold text-sky-700 dark:text-sky-400">{project.status}</p>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold font-poppins">{project.name}</h1>
        <p className="mt-4 text-2xl leading-snug">{project.headline}</p>
        <p className="mt-5 text-slate-600 dark:text-slate-300">{project.role}</p>
        {project.image && <div className="relative mt-10 h-64 md:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700"><Image src={project.image} alt={`${project.name} website preview`} fill sizes="(max-width: 896px) 100vw, 896px" className="object-cover object-top" priority /></div>}
        <div className="mt-12 space-y-10 leading-relaxed text-lg">
          <section><h2 className="text-2xl font-bold mb-3">The problem</h2><p>{project.problem}</p></section>
          <section><h2 className="text-2xl font-bold mb-3">What I built</h2><p>{project.ownership}</p><ul className="mt-5 list-disc pl-6 space-y-3">{project.workflows.map(workflow => <li key={workflow}>{workflow}</li>)}</ul></section>
          <section><h2 className="text-2xl font-bold mb-3">An engineering decision</h2><p>{project.decision}</p></section>
          <section><h2 className="text-2xl font-bold mb-3">Evidence & project status</h2><p>{project.evidence}</p><div className="mt-5 flex flex-wrap gap-6"><a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-400 underline underline-offset-4">Explore {project.name} source</a>{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-400 underline underline-offset-4">Visit {project.name}</a>}</div></section>
          <section className="border-t border-slate-200 dark:border-slate-700 pt-8"><h2 className="text-xl font-semibold">Built with</h2><p className="mt-3 text-base text-slate-600 dark:text-slate-300">{project.tools.join(" · ")}</p></section>
        </div>
        <Link href="/#contact" className="inline-block mt-12 rounded-xl bg-sky-700 text-white px-6 py-3 font-semibold">Discuss a project</Link>
      </article>
    </main>
  );
}
