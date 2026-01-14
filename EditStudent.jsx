import { useParams, Link, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import './EditStudent.css';
export default function EditStudent() {
  const { studentid } = useParams();
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  // const [studentData,setStudentData]=useState({});
  useEffect(() => {
    fetch("http://localhost:3000/students/" + studentid)
      .then((res) => res.json())
      .then((data) => { setId(data.id); setName(data.name); setPlace(data.place); setPhone(data.phone) })
      .catch((err) => console.log(err.message))
  }, [studentid]);
  const handelSubmit = (e) => {
    e.preventDefault();
    const studentData = { id, name, place, phone };
    console.log(studentData);
        fetch("http://localhost:3000/students/" + studentid,{
            method:"PUT",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(studentData)
        })
        .then((res)=>{alert("Student Data updated successfully");
            navigate("/");
        })
        .catch((err)=>console.log(err.message))
  }
  return (
    <div className="container">
      <h1>Edit Student Details</h1>

      <form onSubmit={handelSubmit}>
        <label htmlFor="id">ID:</label>
        <input type="text" id="id" name="id" required value={id} onChange={(e) => setId(e.target.value)} /><br></br>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} /><br></br>
        <label htmlFor="place">Place:</label>
        <input type="text" id="place" name="place" required value={place} onChange={(e) => setPlace(e.target.value)} /><br></br>
        <label htmlFor="phone">Phone:</label>
        <input type="text" id="phone" name="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} />
        <div className="form-actions">
          <button className="btn btn-update">Update</button>
          <Link to="/" className="btn btn-back">Back</Link>
        </div>
      </form>
    </div>
  );
}