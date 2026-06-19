import { Link } from "react-router-dom";

function EmployeeCard({employee}) {

    return (
        <>
            <li>
                <Link to={`/employees/${employee.id}`}>
                    {employee.name}
                </Link>
            </li>
        </>
    )
}

export default EmployeeCard;