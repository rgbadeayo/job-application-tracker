import { Button } from "@/components/ui/button";
import { ArrowRight } from 'lucide-react'

export default function Home() {
  return(
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-6xl font-bold">A Better Way to Track Your Job Applications.</h1>
            <p className="text-muted-foreground mb-10 text-xl">Capture, Organize, and Manage Your Job Search In One Place.</p>
            <div className="flex flex-col items-center gap-4">
              <Button size="lg" className="h-12 px-8 text-lg font-medium">Start for Free <ArrowRight className="ml-12" /></Button>
              <p className="text-sm text-muted-foreground">Free forever. No credit card required</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}