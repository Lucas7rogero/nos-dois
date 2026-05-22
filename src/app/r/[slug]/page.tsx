import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRetrospectiveBySlug } from "@/lib/storage";
import { RetrospectiveViewer } from "@/components/retrospective/RetrospectiveViewer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const retro = getRetrospectiveBySlug(slug);
  if (!retro) return { title: "Nós Dois" };

  const n1 = retro.basics.nickname1 || retro.basics.partner1Name;
  const n2 = retro.basics.nickname2 || retro.basics.partner2Name;

  return {
    title: `${n1} & ${n2} — Retrospectiva Nós Dois`,
    description: retro.generated?.subtitle || `A história de ${n1} e ${n2}`,
    openGraph: {
      title: `${n1} & ${n2} 💕`,
      description:
        retro.generated?.shareableQuotes?.[0] ||
        "Uma retrospectiva emocionante do nosso relacionamento",
      type: "website",
      locale: "pt_BR",
    },
  };
}

export default async function RetrospectivePage({ params }: PageProps) {
  const { slug } = await params;
  const retro = getRetrospectiveBySlug(slug);

  if (!retro || !retro.paid) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const shareUrl = `${baseUrl}/r/${slug}`;

  return <RetrospectiveViewer data={retro} shareUrl={shareUrl} />;
}
