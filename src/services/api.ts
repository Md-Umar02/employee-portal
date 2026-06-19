import axios from "axios";

export function getEmployees(){
    return axios.get("https://jsonplaceholder.typicode.com/users")
}

export function createEmployee(data) {
    return axios.post("https://jsonplaceholder.typicode.com/users", data)
}

export function getEmployeeById(id) {
    return axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
}
