export const dynamic = 'force-dynamic';
import { CourseCard } from "@/components/course-card";
import { Header } from "@/components/ui/header";
import { auth } from "@/auth";
import EmptyPage from "@/components/empty-page";
import { NewClassForm } from "@/components/create-class-form";
import { getClassroomsByUserId } from "@/services/classroom-service";

export default async function Home() {
  const currentUser = await auth();

  const classes = currentUser?.user?.id
    ? await getClassroomsByUserId(currentUser.user.id)
    : [];

  return (
    <div className="flex flex-col flex-1 items-start justify-start">
      <Header />
      <div className="flex w-full flex-row justify-between">
        <h1 className="text-4xl font-bold">
          Your Classrooms, {currentUser?.user?.name && currentUser.user.name}
        </h1>
        <NewClassForm />
      </div>
      <div className="my-8 w-full flex flex-row flex-wrap gap-2">
        {classes.length === 0 ? (
          <EmptyPage />
        ) : (
          classes.map((classroom) => (
            <CourseCard key={classroom.id} classroom={classroom} />
          ))
        )}
      </div>
    </div>
  );
}