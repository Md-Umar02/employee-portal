import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployeeById } from "../services/api";

function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState({});
  const navigate = useNavigate();

  async function fetchUser() {
    const response = await getEmployeeById(id);
    setEmployee(response.data);
  }

  useEffect(() => {
    fetchUser()
  }, [id])

  function back() {
    navigate("/employees")
  }

  return (
    <>
        <h1>Employee Details Page</h1>
        <p>Name: {employee.name}</p>
        <p>Email: {employee.email}</p>
        <p>Phone: {employee.phone}</p>
        <p>Website: {employee.website}</p>
        <button onClick={back} >Back</button>
    </>
  );
}

export default EmployeeDetails;