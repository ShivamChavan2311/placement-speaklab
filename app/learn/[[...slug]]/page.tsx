import { redirect } from "next/navigation";
import { identity, workspace } from "../../../lib/storage";
import { Lab } from "../../../components/lab";
export const dynamic = "force-dynamic";
export default async function Learn() {
  const user = await identity();
  if (!user) redirect("/");
  return <Lab key={user.id} initial={await workspace(user)} />;
}
