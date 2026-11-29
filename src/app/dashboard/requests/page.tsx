import type { Metadata } from "next";
import { SiteShell } from "../../_shared/site-shell";
import { HostWorkspace } from "./host-workspace";

export const metadata: Metadata = {
  title: "Host workspace",
  description: "Review join requests and manage available spots for your trip.",
};

export default async function HostWorkspacePage({ searchParams }: { searchParams: Promise<{ trip?: string | string[] }> }) {
  const { trip } = await searchParams;
  return (
    <SiteShell isDashboard="detail">
      <HostWorkspace tripId={typeof trip === "string" ? trip : "trip-sinhagad"} />
    </SiteShell>
  );
}
