import { ChromaBlink } from "@/components/chroma-blink";
import { InfoCard } from "@/components/info-card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row items-center justify-center gap-8 p-4 lg:p-8">
      <InfoCard />
      <ChromaBlink />
    </main>
  );
}
