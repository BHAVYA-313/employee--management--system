import React from "react";

function EmployeeList({ employees, deleteEmployee, editEmployee }) {

return(

<div>

<h2>Employee List (Table)</h2>

<table>

<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Department</th>
<th>Salary</th>
<th>Actions</th>
</tr>

</thead>

<tbody>

{employees.map(emp => (

<tr key={emp.id}>

<td>{emp.id}</td>
<td>{emp.name}</td>
<td>{emp.email}</td>
<td>{emp.department}</td>
<td>{emp.salary}</td>

<td>

<button onClick={() => editEmployee(emp)}>
Edit
</button>

<button onClick={() => deleteEmployee(emp.id)}>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

<h2>Employee Cards</h2>

<div className="card-container">

{employees.map(emp => (

<div className="card" key={emp.id}>

<h3>{emp.name}</h3>
<p>ID: {emp.id}</p>
<p>Email: {emp.email}</p>
<p>Phone: {emp.phone}</p>
<p>Department: {emp.department}</p>
<p>Designation: {emp.designation}</p>
<p>Salary: {emp.salary}</p>
<p>Date of Joining: {emp.doj}</p>

</div>

))}

</div>

</div>

);

}

export default EmployeeList;