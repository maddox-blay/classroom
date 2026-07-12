export const dynamic = 'force-dynamic';
import { getAllUsers } from "@/services/user-services";
import { redirect } from "next/navigation";
import { auth } from "../auth"
export default async function Home() {
  const users = await getAllUsers();
  const session = await auth();
  if (!session?.user) {
    redirect("/login"); // or render a public landing view instead
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {session?.user?.name && (
        <h1>{session.user.name}</h1>
      )}
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
