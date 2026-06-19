import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <NavLink to="/">Home</NavLink>

            {" | "}

            <NavLink to="/employees">Employees</NavLink>

            {" | "}
            
            <NavLink to="/add-employee">Add Employees</NavLink>
        </nav>
    )
}

export default Navbar;