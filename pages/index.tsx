import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import { WelcomeScreen } from "@/components/welcome/WelcomeScreen";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Seja bem vindo</title>
        <meta name="description" content="Informe seu nome para começar." />
      </Head>
      <div className={`${geistSans.variable} ${geistMono.variable} font-sans`}>
        <WelcomeScreen />
      </div>
    </>
  );
}
