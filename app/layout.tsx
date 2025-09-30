import type { Metadata } from "next"
import "./globals.css"
import { Cormorant_Infant, Comfortaa } from "next/font/google"
import styles from "@/app/layout.module.css"
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Music",
  description: "Music website",
};

export const cormorant = Cormorant_Infant({ weight: "500" });
export const comfortaa = Comfortaa({ weight: "700", variable: '--font-title' });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.className} ${comfortaa.variable}`}>
        <div className="container">
          <Header />
          <div className={styles.background_container}>
            <div className={styles.background_side_left}></div>
            <div className={styles.background_side_right}></div>
            <div className={styles.background}>
              <div className={styles.waves}></div>
              {children}
            </div>
          </div>
          <footer></footer>
        </div>
      </body >
    </html >
  );
}
