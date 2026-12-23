import type { Metadata } from "next";
import About from "@/components/sections/About";
import History from "@/components/sections/History";

export const metadata: Metadata = {
  title: "Sobre a SmartRoot",
  description: "Conheça a SmartRoot, sua atuação e sua história.",
};

export default function SobrePage() {
  return (
    <div className="pt-24">
      <h1 className="sr-only">Sobre a SmartRoot</h1>
      <About />
      <History />
    </div>
  );
}
