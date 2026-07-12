export const dynamic = 'force-dynamic';
import { getAllUsers } from "@/services/user-services";
export default async function Home() {
  const users = await getAllUsers()
  
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
