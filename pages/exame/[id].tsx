import Head from "next/head";
import { useRouter } from "next/router";
import { ExameDetailSection } from "@/components/exame/ExameDetailSection";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { findExameById } from "@/utils/funcs/exames/findExameById";
import { formatExameDate } from "@/utils/funcs/exames/formatExameDate";

export default function ExameDetailPage() {
  const router = useRouter();
  const rawId = router.query.id;
  const exameId = typeof rawId === "string" ? rawId : "";
  const exames = useAppSelector((state) =>
    state.saveObject.saveObject.getExamesDeConsciencia(),
  );
  const exame = exameId ? findExameById(exames, exameId) : undefined;
  const pageTitle = exame
    ? `Exame de ${formatExameDate(exame.getDia())} | Sins Counter`
    : "Exame de Consciência | Sins Counter";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="Lista de pecados do dia e reflexão em Markdown do seu exame de consciência."
        />
      </Head>
      {router.isReady ? <ExameDetailSection exameId={exameId} /> : null}
    </>
  );
}
