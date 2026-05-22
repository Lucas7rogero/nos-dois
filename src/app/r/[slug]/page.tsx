import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getRetrospectiveBySlug } from "@/lib/storage";
import { RetrospectiveViewer } from "@/components/retrospective/RetrospectiveViewer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const retro = await getRetrospectiveBySlug(slug);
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

/** Página exibida quando o link existe mas o pagamento ainda não foi confirmado */
function LockedRetrospective({
  names,
}: {
  names: string;
}) {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
      <p className="text-4xl mb-4">🔒</p>
      <h1 className="text-2xl font-bold mb-2">Retrospectiva de {names}</h1>
      <p className="text-white/55 mb-6 leading-relaxed">
        Esta retrospectiva ainda não foi desbloqueada. Quem criou precisa
        finalizar o pagamento para liberar o link e o QR Code.
      </p>
      <Link
        href="/criar"
        className="btn-primary px-6 py-3 rounded-2xl font-semibold text-white inline-block"
      >
        Criar a minha retrospectiva
      </Link>
    </div>
  );
}

export default async function RetrospectivePage({ params }: PageProps) {
  const { slug } = await params;
  const retro = await getRetrospectiveBySlug(slug);

  if (!retro) {
    notFound();
  }

  const names =
    `${retro.basics.nickname1 || retro.basics.partner1Name} & ${retro.basics.nickname2 || retro.basics.partner2Name}`;

  if (!retro.paid) {
    return <LockedRetrospective names={names} />;
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const shareUrl = `${baseUrl}/r/${slug}`;

  return <RetrospectiveViewer data={retro} shareUrl={shareUrl} />;
}
