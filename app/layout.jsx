import "./globals.css";
import SessionWrapper from "../components/sessionWrapper/sessionWrapper";

export const metadata = {
  title: "CREATORX",
  description: "The Future of Digital Stardom. Build your empire, engage your most loyal fans, and scale your influence.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;700;800&family=Hanken+Grotesk:wght@400;500;700&family=Jetbrains+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      <body className="min-h-screen bg-background text-on-background flex flex-col font-body overflow-x-hidden selection:bg-primary selection:text-on-primary">
        <SessionWrapper>
          {children}
        </SessionWrapper>
      </body>
    </html>
  );
}
