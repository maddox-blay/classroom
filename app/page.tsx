export const dynamic = 'force-dynamic';
import { getAllUsers } from "@/services/user-services";
import { CourseCard } from "@/components/course-card";
import { Header } from "@/components/ui/header";
import { auth } from "@/auth";
export default async function Home() {
  const currentUser = await auth();
  const users = await getAllUsers()
  return (
    <div className="flex flex-col flex-1 items-start justify-start">
      <Header />

      <h1 className="text-4xl font-bold">Your Classrooms, {currentUser?.user?.name && currentUser.user.name}</h1>
      <div className="mt-8 w-full flex flex-row gap-2">
        <CourseCard />
        <CourseCard />
      </div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}
