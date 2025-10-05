import type { Metadata } from "next"
import "./globals.css"
import localFont from "next/font/local"
import styles from "@/app/layout.module.css"
import Header from "@/app/components/Header"
import Footer from "@/app/components/Footer"

export const metadata: Metadata = {
  title: "Music",
  description: "Music website",
};

const font_south = localFont({
  src: "../public/fonts/South/South.woff",
  variable: "--font-south"
})

const font_vela = localFont({
  src: [
    {
      path: "../public/fonts/VelaSans/Static/Web/VelaSans-Regular.woff",
      weight: "400",
    },
    {
      path: "../public/fonts/VelaSans/Static/Web/VelaSans-Bold.woff",
      weight: "700",
    },
    {
      path: "../public/fonts/VelaSans/Static/Web/VelaSans-ExtraLight.woff",
      weight: "300",
    },
  ]
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${font_vela.className} ${font_south.variable}`}>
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
          <Footer />
        </div>
      </body >
    </html >
  );
}