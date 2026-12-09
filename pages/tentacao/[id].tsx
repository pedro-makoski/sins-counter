import Head from "next/head";
import { useRouter } from "next/router";
import { TemptationHelpScreen } from "@/components/tentacao/TemptationHelpScreen";
import { useAppSelector } from "@/lib/store/useAppSelector";
import { findSinById } from "@/utils/funcs/sins/findSinById";

export default function TemptationHelpPage() {
  const router = useRouter();
  const rawId = router.query.id;
  const sinId = typeof rawId === "string" ? rawId : "";
  const sins = useAppSelector((state) => state.saveObject.saveObject.getSins());
  const sin = sinId ? findSinById(sins, sinId) : undefined;
  const pageTitle = sin
    ? `Ajude na tentação | ${sin.getName()}`
    : "Ajude na tentação | Sins Counter";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content="Orações recomendadas para ajudar a vencer o momento de tentação."
        />
      </Head>
      {router.isReady ? <TemptationHelpScreen sinId={sinId} /> : null}
    </>
  );
}
