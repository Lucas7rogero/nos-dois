import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-2xl font-bold mb-2">Retrospectiva não encontrada</h1>
      <p className="text-white/50 mb-6">
        Esse link pode ter expirado ou não existe.
      </p>
      <Link
        href="/criar"
        className="btn-primary px-6 py-3 rounded-2xl font-semibold text-white"
      >
        Criar nossa retrospectiva
      </Link>
    </div>
  );
}
