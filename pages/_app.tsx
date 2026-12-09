import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Provider } from "react-redux";
import { AppShell } from "@/components/layout/AppShell";
import { store } from "@/lib/store/store";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <style jsx global>{`
        :root {
          --font-sans: ${geistSans.style.fontFamily};
          --font-geist-mono: ${geistMono.style.fontFamily};
        }
      `}</style>
      <MotionConfig reducedMotion="user">
        <div
          className={`${geistSans.variable} ${geistMono.variable} font-sans`}
        >
          <AppShell>
            <Component {...pageProps} />
          </AppShell>
        </div>
      </MotionConfig>
    </Provider>
  );
}
