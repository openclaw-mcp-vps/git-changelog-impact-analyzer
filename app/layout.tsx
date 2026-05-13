import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Git Changelog Impact Analyzer — Changelogs with Business Context",
  description: "Analyze git commits and PRs to generate changelogs with customer impact, breaking changes, and rollback instructions. Built for engineering managers and DevOps teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f4dc114c-a9f5-4702-a05a-7716d7e4ca99"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
