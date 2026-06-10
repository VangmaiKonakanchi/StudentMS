import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { StudentContext } from "../context/StudentContext";

function AddStudent() {
  const navigate = useNavigate();

  const { students, setStudents } =
    useContext(StudentContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      id: Date.now(),
      name,
      email,
      department,
    };
    console.log("Before Save:", students);
console.log("New Student:", newStudent);

    setStudents([...students, newStudent]);

    navigate("/students");
  };

  return (
    <MainLayout>
      <h1 className="text-2xl font-bold mb-4">
        Add Student
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow"
      >
        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Department"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setDepartment(e.target.value)
          }
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Student
        </button>
      </form>
    </MainLayout>
  );
}

export default AddStudent;