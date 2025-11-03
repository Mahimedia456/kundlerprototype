import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  icons: [
    { rel: "icon", url: "/icon.png" },          // uses src/app/icon.png
    { rel: "apple-touch-icon", url: "/icon.png" }
  ],
};
