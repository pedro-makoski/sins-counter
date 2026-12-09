import Head from "next/head";
import { HomeSection } from "@/components/menu/HomeSection";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Home | Sins Counter</title>
        <meta
          name="description"
          content="Visão geral e acesso rápido às suas práticas diárias."
        />
      </Head>
      <HomeSection />
    </>
  );
}
