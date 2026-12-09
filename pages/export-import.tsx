import Head from "next/head";
import { ExportImportSection } from "@/components/menu/ExportImportSection";

export default function ExportImportPage() {
  return (
    <>
      <Head>
        <title>Export/Import | Sins Counter</title>
        <meta
          name="description"
          content="Importe ou exporte seus dados salvos em formato JSON."
        />
      </Head>
      <ExportImportSection />
    </>
  );
}
