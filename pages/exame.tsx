import Head from "next/head";
import { ExameSection } from "@/components/menu/ExameSection";

export default function ExamePage() {
  return (
    <>
      <Head>
        <title>Exame de Consciências | Sins Counter</title>
        <meta
          name="description"
          content="Reflita sobre suas ações e registre seu exame de consciência."
        />
      </Head>
      <ExameSection />
    </>
  );
}
