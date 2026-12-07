import { redirect } from "next/navigation";
import { identity } from "../lib/storage";
import { Auth } from "../components/auth";
export const dynamic = "force-dynamic";
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; token?: string }>;
}) {
  const { mode, token } = await searchParams;
  if (mode !== "reset" && (await identity())) redirect("/learn");
  return <Auth mode={mode ?? "login"} token={token ?? ""} />;
}
