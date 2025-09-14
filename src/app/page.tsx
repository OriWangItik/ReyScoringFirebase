import { ExamScorer } from "@/components/exam-scorer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
          <h1 className="text-2xl font-bold text-primary font-headline">
            Neuropsychological Test Scorer
          </h1>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6">
        <ExamScorer />
      </main>
    </div>
  );
}
