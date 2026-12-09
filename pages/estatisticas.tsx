import Head from "next/head";
import { EstatisticasSection } from "@/components/menu/EstatisticasSection";

export default function EstatisticasPage() {
  return (
    <>
      <Head>
        <title>Estatísticas dos pecados | Sins Counter</title>
        <meta
          name="description"
          content="Acompanhe padrões, frequência e evolução ao longo do tempo."
        />
      </Head>
      <EstatisticasSection />
    </>
  );
}
