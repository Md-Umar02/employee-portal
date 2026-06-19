import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import EmployeeCard from '../components/EmployeeCard';
import { getEmployees } from '../services/api';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  async function fetchUsers() {
    try {
        const response = await getEmployees()
        setEmployees(response.data)
        setLoading(false);    } 
    catch (error) {
        setError('Failed to fetch users.');
        setLoading(false);
    }
  }

    const filteredEmployees = employees.filter(employee => employee.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
      )

  useEffect(() => {
    fetchUsers()
  }, [])

  if(loading) return <p>Loading...</p>
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <>
        <input 
        type="text" 
        placeholder="Search employee"
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)}>
      </input> 

      {filteredEmployees.map((employee) => (
            <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </>
  );
}

export default Employees;