import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard-header";
import { ApplicationsTable } from "@/components/applications-table";
import { StatsCards } from "@/components/stats-cards";
import { cookies } from "next/headers";

export default async function DashboardPage() {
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
    }/api/applications`,
    {
      cache: "no-store",
      headers: {
        Cookie: cookieHeader,
      },
    }
  );

  const applications = response.ok ? await response.json() : [];

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader user={session} />
      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold tracking-tight">
              Applications Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage and track all your job applications
            </p>
          </div>

          <StatsCards applications={applications || []} />

          <div className="mt-8">
            <ApplicationsTable applications={applications || []} />
          </div>
        </div>
      </main>
    </div>
  );
}
