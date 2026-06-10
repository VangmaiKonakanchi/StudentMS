import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { StudentContext } from "../context/StudentContext";
import { Link } from "react-router-dom";

   function Students() {
  const { students } = useContext(StudentContext);

  console.log(students); 

  const [search, setSearch] = useState("");

  const deleteStudent = (id) => {
    const updatedStudents =
      students.filter(
        (student) => student.id !== id
      );

    setStudents(updatedStudents);
  };

  const filteredStudents =
    students.filter((student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <MainLayout>
      <div className="flex justify-between mb-5">
        <h1 className="text-2xl font-bold">
          Students
        </h1>

        <Link to="/add-student">
          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add Student
          </button>
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search Student"
        className="border p-2 w-full mb-5"
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map(
            (student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  {student.department}
                </td>

                <td>
                  <button
                    className="bg-red-500 text-white px-3 py-1 rounded"
                    onClick={() =>
                      deleteStudent(
                        student.id
                      )
                    }
                  >
                    Delete
                  </button>
                </td>
                <td>
  <Link
    to={`/edit-student/${student.id}`}
  >
    <button
      className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
    >
      Edit
    </button>
  </Link>

  <button
    className="bg-red-500 text-white px-3 py-1 rounded"
    onClick={() =>
      deleteStudent(student.id)
    }
  >
    Delete
  </button>
</td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </MainLayout>
  );
}

export default Students;