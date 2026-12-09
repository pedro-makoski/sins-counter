import Head from "next/head";
import { WelcomeScreen } from "@/components/welcome/WelcomeScreen";

export default function WelcomePage() {
  return (
    <>
      <Head>
        <title>Seja bem vindo</title>
        <meta name="description" content="Informe seu nome para começar." />
      </Head>
      <WelcomeScreen />
    </>
  );
}
