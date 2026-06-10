import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="
      w-64
      min-h-screen
      bg-gray-900
      text-white
      p-5"
    >
      <h1
        className="
        text-2xl
        font-bold
        mb-8"
      >
        StudentMS
      </h1>

      <ul className="space-y-4">

        <li>
          <Link to="/dashboard">
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/students">
            Students
          </Link>
        </li>

        <li>
          <Link to="/faculty">
            Faculty
          </Link>
        </li>

        <li>
          <Link to="/courses">
            Courses
          </Link>
        </li>

        <li>
          <Link to="/attendance">
            Attendance
          </Link>
        </li>

        <li>
          <Link to="/marks">
            Marks
          </Link>
        </li>

        <li>
          <Link to="/settings">
            Settings
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;