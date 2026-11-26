import { ClassroomContent } from "@/components/Classroom/ClassroomContent";
import { getAllClassrooms } from "@/services/classroom-service";

export default async function ClassroomPage() {
  const classesData = await getAllClassrooms();

  return (
    <div>
      <ClassroomContent classrooms={classesData} />
    </div>
  );
}
