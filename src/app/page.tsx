import ButtonSignOut from "@/component/ui/auth/ButtonSignOut";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();
  if (!session) redirect("/sign-in");
  
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold ">Welcome to Home Page</h1>
      <p className="mt-4 text-lg">Login as {session.user?.email}</p>
      <ButtonSignOut />
    </div>
  );
}
