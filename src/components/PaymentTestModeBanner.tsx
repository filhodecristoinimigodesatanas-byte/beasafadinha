import { getPaddleEnvironment } from "@/lib/paddle";

export function PaymentTestModeBanner() {
  if (getPaddleEnvironment() !== "sandbox") {
    return null;
  }

  return (
    <div className="border-b border-border bg-secondary px-4 py-2 text-center text-xs text-secondary-foreground" role="note">
      Pagamentos na pré-visualização estão em modo de teste. Nenhuma cobrança real será feita.{" "}
      <a
        href="https://docs.lovable.dev/features/payments#test-and-live-environments"
        target="_blank"
        rel="noopener noreferrer"
        className="underline"
      >
        Saiba mais
      </a>
    </div>
  );
}
