import { Button } from "@/components/ui/button"
import { FileText, Users, Filter, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <FileText className="size-6 text-primary" />
            <span className="text-lg font-semibold">RecruitFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
            Streamline Your Hiring Process
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            Manage hundreds of applications efficiently. Track candidates, update statuses, and find the perfect fit for
            your team.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </section>

        {/* Features */}
        <section className="border-t bg-muted/30 py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">Everything you need to hire smarter</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="size-6 text-primary" />
                </div>
                <h3 className="font-semibold">Application Management</h3>
                <p className="text-sm text-muted-foreground">
                  Store and organize all candidate applications in one place
                </p>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="size-6 text-primary" />
                </div>
                <h3 className="font-semibold">Candidate Tracking</h3>
                <p className="text-sm text-muted-foreground">Track each candidate through the hiring pipeline</p>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <Filter className="size-6 text-primary" />
                </div>
                <h3 className="font-semibold">Smart Filtering</h3>
                <p className="text-sm text-muted-foreground">
                  Quickly filter by status, position, and experience level
                </p>
              </div>
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="size-6 text-primary" />
                </div>
                <h3 className="font-semibold">Pipeline Overview</h3>
                <p className="text-sm text-muted-foreground">Visualize your hiring funnel at a glance</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-24 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">Ready to transform your hiring?</h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            Join hundreds of recruiters who have streamlined their application process
          </p>
          <Button size="lg" asChild>
            <Link href="/auth/sign-up">Get Started Free</Link>
          </Button>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 RecruitFlow. Built with Next.js and MongoDB.
        </div>
      </footer>
    </div>
  )
}
