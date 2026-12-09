import Head from "next/head";
import { ExameSection } from "@/components/exame/ExameSection";

export default function ExamePage() {
  return (
    <>
      <Head>
        <title>Exame de Consciências | Sins Counter</title>
        <meta
          name="description"
          content="Reflita sobre suas ações, registre os pecados do dia e escreva melhorias em Markdown."
        />
      </Head>
      <ExameSection />
    </>
  );
}
