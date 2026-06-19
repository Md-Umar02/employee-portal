import axios from "axios";
import { useState } from "react";
import { createEmployee } from "../services/api";

function AddEmployee() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  })
  const [message, setMessage] = useState("");

  function handleChange(e) {
    const {name, value} = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: value
    }));
  }
  
  async function handleSubmit(e){
      e.preventDefault();
      console.log(formData)
      const response = await createEmployee(formData)
      console.log(response.data)
      setFormData({
        name: "",
        email: "",
        phone: ""
      })
      setMessage("Employee created successfully")
  }
  
  return (
    <>
        <h1>Add Employee Page</h1>
        <p>{message}</p>
        <form onSubmit={handleSubmit}>
            <input onChange={handleChange} name="name" value={formData.name}></input>
            <input onChange={handleChange} name="email" value={formData.email}></input>
            <input onChange={handleChange} name="phone" value={formData.phone}></input>
            <input type="submit" value="Submit" disabled={!formData.name || !formData.email || !formData.phone}></input>
        </form>
    </>
    )
}

export default AddEmployee