import { notFound } from "next/navigation";
import { CoopChallengeGame } from "@/components/experiments/CoopChallengeGame";
import { Header } from "@/components/layout/Header";
import { ExperimentShell } from "@/components/experiments/ExperimentShell";
import { SandboxLabGame } from "@/components/experiments/SandboxLabGame";
import { getExperimentById } from "@/lib/experiments";
import { ExperimentId } from "@/types/experiment";

type ExperimentDetailPageProps = {
  params: {
    id: string;
  };
};

export default function ExperimentDetailPage({ params }: ExperimentDetailPageProps) {
  const id = params.id as ExperimentId;
  const experiment = getExperimentById(id);

  if (!experiment) {
    notFound();
  }

  if (id === "science-sandbox") {
    return <SandboxLabGame />;
  }

  if (id === "cooperative-challenge") {
    return <CoopChallengeGame />;
  }

  return (
    <main className="min-h-screen">
      <Header />
      <ExperimentShell experiment={experiment} />
    </main>
  );
}
