import type { Metadata } from "next";
import { cookies } from "next/headers";
import "@/app/globals.css";
import Image from "next/image";
import localFont from "next/font/local";
import backImg from "@/public/img/background/background.png";
import styles from "@/app/home.module.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Music",
  description: "Music website",
};

const font_south = localFont({
  src: "../public/fonts/South/South.woff",
  variable: "--font-south",
  preload: true
});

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
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookiesStore = await cookies();
  const city = cookiesStore.get("city")?.value || "";
  const cityConfirmed = cookiesStore.get("cityConfirmed")?.value === "1";

  return (
    <html lang="en">
      <body className={`${font_vela.className} ${font_south.variable} ${styles.relative}`}>
        <div className={styles["back-img-container"]}>
          <Image className={styles["back-img"]} src={backImg} alt="background" loading="eager" priority={true} />
        </div>
        <div className={styles["top-content"]}>
          <Header city={city} cityConfirmed={cityConfirmed} />
          <div className="container">
            <div className={styles["back-img-container-wav"]}></div>
            <div className={styles["top-content"]}>
              {children}
            </div>
          </div>
          <Footer />
        </div>
      </body >
    </html >
  );
}
