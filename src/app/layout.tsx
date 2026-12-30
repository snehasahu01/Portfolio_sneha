import type { Metadata } from "next";
import { Anton, Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sneha Sahu — Data Analyst | ML & Generative AI Portfolio",
  description:
    "Personal portfolio of Sneha Sahu, B.Tech Computer Science (Cyber Security) student and fresher focused on Data Analytics, Machine Learning, Deep Learning, and Generative AI.",
  openGraph: {
    title: "Sneha Sahu — Data Analyst | ML & Generative AI Portfolio",
    description:
      "Data Analytics, Machine Learning, Deep Learning, and Generative AI projects by Sneha Sahu.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${anton.variable} ${fraunces.variable} antialiased`}
    >
      <body className="bg-[#080403] text-[#ede6df] overflow-x-hidden selection:bg-[#9d212c] selection:text-[#ede6df]">
        {children}
      </body>
    </html>
  );
}
