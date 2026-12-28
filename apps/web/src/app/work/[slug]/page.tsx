import { notFound } from 'next/navigation'
import {
  DetailShell,
  HighlightsSection,
  ProjectCover,
  RelatedLinks,
  RetrospectiveBody,
  RetrospectiveSection,
  TechStackSection,
} from '@/components/project-detail'
import { PROJECTS } from '@/models/project-data'
import { pageMetadata } from '@/models/site-meta'
import { OtherProjects } from './other-projects'

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: WorkDetailPageProps) {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) return { title: 'Work | Dalre' }
  return pageMetadata(`${project.title} | Dalre`, project.subtitle)
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <DetailShell backHref="/work" backLabel="← Work 목록으로">
      <ProjectCover project={project} />
      <TechStackSection techStack={project.techStack} />
      <HighlightsSection highlights={project.highlights} />
      {project.retrospective && (
        <RetrospectiveSection>
          <RetrospectiveBody
            retrospective={project.retrospective}
            retroKeywords={project.retroKeywords}
            accentColor={project.accentColor}
          />
        </RetrospectiveSection>
      )}
      <RelatedLinks links={project.relatedLinks} />
      <OtherProjects currentSlug={slug} />
    </DetailShell>
  )
}
