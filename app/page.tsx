export const dynamic = 'force-dynamic';
import { getAllUsers } from "@/services/user-services";
import { CourseCard } from "@/components/course-card";
export default async function Home() {
  const users = await getAllUsers()
  return (
    <div className="flex flex-col flex-1 items-start justify-start">
      <h1 className="text-4xl font-bold">Your Classrooms</h1>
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
