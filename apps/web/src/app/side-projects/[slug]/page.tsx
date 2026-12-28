import { notFound } from 'next/navigation'
import {
  DetailShell,
  HighlightsSection,
  ProjectCover,
  RelatedLinks,
  RetrospectiveBody,
  RetrospectiveSection,
  ScreenshotsSection,
  TechStackSection,
} from '@/components/project-detail'
import { SIDE_PROJECTS } from '@/models/side-project-data'
import { pageMetadata } from '@/models/site-meta'

export function generateStaticParams() {
  return SIDE_PROJECTS.map((p) => ({ slug: p.slug }))
}

interface SideProjectDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: SideProjectDetailPageProps) {
  const { slug } = await params
  const project = SIDE_PROJECTS.find((p) => p.slug === slug)
  if (!project) return { title: 'Side Projects | Dalre' }
  return pageMetadata(`${project.title} | Dalre`, project.subtitle)
}

export default async function SideProjectDetailPage({ params }: SideProjectDetailPageProps) {
  const { slug } = await params
  const project = SIDE_PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <DetailShell backHref="/side-projects" backLabel="← Side Projects 목록으로">
      <ProjectCover project={project} companyLabel="Type" />
      <TechStackSection techStack={project.techStack} />
      <HighlightsSection highlights={project.highlights} />
      <ScreenshotsSection screenshots={project.screenshots} />
      {project.retrospective && (
        <RetrospectiveSection>
          <RetrospectiveBody
            retrospective={project.retrospective}
            retroKeywords={project.retroKeywords}
            accentColor={project.accentColor}
          />
        </RetrospectiveSection>
      )}
      <RelatedLinks links={project.relatedLinks} title="Links" />
    </DetailShell>
  )
}
