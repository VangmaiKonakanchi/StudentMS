import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
function Dashboard() {

  const { students } =
    useContext(StudentContext);

  return (
    <MainLayout>

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <DashboardCard
          title="Students"
          value={students.length}
        />

        <DashboardCard
          title="Faculty"
          value="20"
        />

        <DashboardCard
          title="Courses"
          value="10"
        />

        <DashboardCard
          title="Attendance"
          value="92%"
        />

      </div>

    </MainLayout>
  );
}
export default Dashboard;