/// <reference types="@esri/calcite-components/types/react" />

import type { Metadata } from "next";
import { QueryProvider } from "@app/lib/providers/QueryProvider";
import "@/app/globals.css";
export const metadata: Metadata = {
  title: "Awesome spectral indices live",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
