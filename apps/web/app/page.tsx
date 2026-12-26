import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Dashboard } from "../components/dashboard";
import { Protected } from "../components/session";

export default async function HomePage() {
  const sessionCookies = await cookies();
  // This only chooses where to start. Protected still checks the session with the API.
  if (!sessionCookies.has("__Host-flux_session") && !sessionCookies.has("flux_session")) {
    redirect("/login?next=%2F");
  }
  return <Protected><Dashboard /></Protected>;
}
