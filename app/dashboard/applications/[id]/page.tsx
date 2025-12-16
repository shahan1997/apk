import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard-header";
import { ApplicationDetail } from "@/components/application-detail";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { cookies } from "next/headers";

export default async function ApplicationDetailPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  const cookieStore = await cookies();
  const allCookies = cookieStore.getAll();
  const cookieHeader = allCookies
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

  const response = await fetch(
    `${
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
    }/api/applications/${params.id}`,
    {
      cache: "no-store",
      headers: {
        Cookie: cookieHeader,
      },
    }
  );

  if (!response.ok) {
    redirect("/dashboard");
  }

  const application = await response.json();

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader user={session} />
      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto max-w-4xl px-4 py-8">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 size-4" />
              Back to Dashboard
            </Link>
          </Button>

          <ApplicationDetail application={application} />
        </div>
      </main>
    </div>
  );
}
