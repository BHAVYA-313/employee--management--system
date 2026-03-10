import React, { useState } from "react";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import EditEmployee from "./components/EditEmployee";

function App() {

const [employees, setEmployees] = useState([]);
const [editingEmployee, setEditingEmployee] = useState(null);

const addEmployee = (employee) => {
setEmployees([...employees, employee]);
};

const deleteEmployee = (id) => {

if(window.confirm("Are you sure you want to delete this employee?")){
setEmployees(employees.filter(emp => emp.id !== id));
}

};

const editEmployee = (emp) => {
setEditingEmployee(emp);
};

const updateEmployee = (updatedEmp) => {

setEmployees(
employees.map(emp =>
emp.id === updatedEmp.id ? updatedEmp : emp
)
);

setEditingEmployee(null);

};

return (

<div className="container">

<h1>Employee Management System</h1>

{editingEmployee ? (
<EditEmployee
employee={editingEmployee}
updateEmployee={updateEmployee}
/>
) : (
<AddEmployee addEmployee={addEmployee}/>
)}

<EmployeeList
employees={employees}
deleteEmployee={deleteEmployee}
editEmployee={editEmployee}
/>

</div>

);

}

export default App;