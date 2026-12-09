import Head from "next/head";
import { PecadosSection } from "@/components/pecados/PecadosSection";

export default function PecadosPage() {
  return (
    <>
      <Head>
        <title>Pecados | Sins Counter</title>
        <meta
          name="description"
          content="Cadastre, pesquise, edite e acompanhe cada pecado individualmente."
        />
      </Head>
      <PecadosSection />
    </>
  );
}
