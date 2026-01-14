import { useParams,Link } from 'react-router';
import "./ViewDetails.css";
import { useEffect,useState } from 'react';

export default function ViewDetails() {
  const { studentid } = useParams();
  const [studentData,setStudentData]=useState({});
useEffect(()=>{
    fetch("http://localhost:3000/students/"+studentid)
    .then((res)=>res.json())
    .then((data)=>setStudentData(data))
    .catch((err)=>console.log(err.message))
},[]);
  return (
    <div classname="container">
      <h1>Student Details</h1>
      {studentData && <div classname="details">
        <p><strong>ID:</strong>{studentData.id}</p>
        <p><strong>Name:</strong>{studentData.name}</p>
        <p><strong>Place:</strong>{studentData.place}</p>
        <p><strong>Phone:</strong>{studentData.phone}</p>
      </div>}
      <Link to="/" className="view-btn-back">Back</Link>
    </div>
  );
}