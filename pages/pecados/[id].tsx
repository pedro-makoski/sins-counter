import Head from "next/head";
import { useRouter } from "next/router";
import { SinDetailSection } from "@/components/pecados/SinDetailSection";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { findSinById } from "@/utils/funcs/sins/findSinById";

export default function PecadoDetailPage() {
  const router = useRouter();
  const rawId = router.query.id;
  const sinId = typeof rawId === "string" ? rawId : "";
  const sins = useAppSelector((state) => state.saveObject.saveObject.getSins());
  const sin = sinId ? findSinById(sins, sinId) : undefined;
  const pageTitle = sin
    ? `${sin.getName()} | Pecados`
    : "Pecado | Sins Counter";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="Detalhes, dificuldade e histórico do pecado selecionado."
        />
      </Head>
      {router.isReady ? <SinDetailSection sinId={sinId} /> : null}
    </>
  );
}
