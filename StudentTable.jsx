import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import "./StudentTable.css";

export default function StudentTable() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const DisplayDetails = (id) => {
    navigate("/student/view/" + id);
  };

  const EditDetails = (id) => {
    navigate("/student/edit/" + id);
  };

  const DeleteDetails = (id) => {
    if (window.confirm("Are you sure to delete this record?")) {
      fetch("http://localhost:3000/students/" + id, {
        method: "DELETE",
      })
        .then(() => {
          alert("Student record deleted successfully");
          setStudents(students.filter((item) => item.id !== id));
        })
        .catch((err) => console.log(err.message));
    }
  };

  useEffect(() => {
    fetch("http://localhost:3000/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.log(err.message));
  }, []);

  return (
    <div className="container">
      <h2>Student Records</h2>

      <div className="table-container">
        <Link to="/student/create" className="btn btn-add">
          Add New Student
        </Link>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Place</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.place}</td>
                <td>{item.phone}</td>
                <td>
                  <button
                    onClick={() => DisplayDetails(item.id)}
                    className="btn btn-info"
                  >
                    View
                  </button>
                  <button
                    onClick={() => EditDetails(item.id)}
                    className="btn btn-primary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => DeleteDetails(item.id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
