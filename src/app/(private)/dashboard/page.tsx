import { AddStudentFlow } from "@/components/AddStudentFlow";
import { Header } from "@/components/Dashboard/Header";
import { RecentEnrollments } from "@/components/Dashboard/RecentEnrollments";
import { Stats } from "@/components/Dashboard/Stats";
import { mockRecentEnrollments } from "@/mocks/tutorhub-data";
import { getClassroomStats } from "@/services/classroom-service";

export default async function Dashboard() {
  const stats = await getClassroomStats();

  return (
    <div>
      <Header />
      <Stats stats={stats} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <RecentEnrollments recentEnrollments={mockRecentEnrollments} />
        </div>
        <div className="lg:col-span-1">
          <AddStudentFlow />
        </div>
      </div>
    </div>
  );
}
