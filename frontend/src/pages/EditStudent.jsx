import { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import MainLayout from "../layouts/MainLayout";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { students, setStudents } =
    useContext(StudentContext);

  const student = students.find(
    (s) => s.id === Number(id)
  );

  const [name, setName] =
    useState(student?.name || "");

  const [email, setEmail] =
    useState(student?.email || "");

  const [department, setDepartment] =
    useState(student?.department || "");

  const updateStudent = (e) => {
    e.preventDefault();

    const updatedStudents =
      students.map((s) =>
        s.id === Number(id)
          ? {
              ...s,
              name,
              email,
              department,
            }
          : s
      );

    setStudents(updatedStudents);

    navigate("/students");
  };

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold mb-4">
        Edit Student
      </h1>

      <form
        onSubmit={updateStudent}
        className="bg-white p-6 shadow rounded"
      >
        <input
          className="border p-2 w-full mb-3"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          className="border p-2 w-full mb-3"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          className="border p-2 w-full mb-3"
          value={department}
          onChange={(e) =>
            setDepartment(e.target.value)
          }
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>
      </form>
    </MainLayout>
  );
}

export default EditStudent;