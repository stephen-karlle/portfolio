import { ProjectDetailsSection } from "@/features/projects/details";

type ProjectPageProps = {
  params: Promise<{ name: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { name } = await params;

  return <ProjectDetailsSection slug={name} />;
}
