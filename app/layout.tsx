import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = {
  title: "Placement SpeakLab",
  description: "Practice English for interviews and group discussions.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
