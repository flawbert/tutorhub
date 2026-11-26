import AttendanceTable from "@/components/Attendance/AttendanceTable";
import { getAttendanceForDate } from "@/services/attendance-service";
import { getAllClassrooms } from "@/services/classroom-service";
import { getStudentsByClassroom } from "@/services/enrollment-service";

type FrequenciaPageProps = {
  searchParams: Promise<{ turma?: string }>;
};

export default async function FrequenciaPage({
  searchParams,
}: FrequenciaPageProps) {
  const { turma } = await searchParams;
  const classroomId = turma ? Number(turma) : undefined;

  const [classrooms, students, attendanceRecords] = await Promise.all([
    getAllClassrooms(),
    getStudentsByClassroom(classroomId),
    getAttendanceForDate(classroomId),
  ]);

  return (
    <div>
      <AttendanceTable
        classroomId={classroomId}
        classrooms={classrooms}
        initialStudents={students}
        initialAttendance={attendanceRecords}
      />
    </div>
  );
}
