import PetDetailView from "@/components/sections/adopt/PetDetailView";

interface PetDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PetDetailPage({ params }: PetDetailPageProps) {
  const { id } = await params;
  return <PetDetailView id={id} />;
}
