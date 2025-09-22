import "./globals.css";
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body className=" flex flex-col items-center p-6">
        <header className="w-full max-w-5xl mb-6 ">
          <h1 className="text-2xl font-bold text-green-800 text-center">
            TCAS69 Portfolio
          </h1>
        </header>
        {children}
      </body>
    </html>
  );
}
