import React, { useState } from "react";

function AddEmployee({ addEmployee }) {

const [employee, setEmployee] = useState({
id:"",
name:"",
email:"",
phone:"",
department:"",
designation:"",
salary:"",
doj:""
});

const handleChange = (e) => {

setEmployee({
...employee,
[e.target.name]: e.target.value
});

};

const handleSubmit = (e) => {

e.preventDefault();

if(!employee.id || !employee.name || !employee.email){
alert("Please fill required fields");
return;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(employee.email)){
alert("Invalid Email Format");
return;
}

if(isNaN(employee.salary)){
alert("Salary must be numeric");
return;
}

addEmployee(employee);

setEmployee({
id:"",
name:"",
email:"",
phone:"",
department:"",
designation:"",
salary:"",
doj:""
});

};

return(

<form onSubmit={handleSubmit}>

<h2>Add Employee</h2>

<input
name="id"
placeholder="Employee ID"
value={employee.id}
onChange={handleChange}
/>

<input
name="name"
placeholder="Name"
value={employee.name}
onChange={handleChange}
/>

<input
name="email"
placeholder="Email"
value={employee.email}
onChange={handleChange}
/>

<input
name="phone"
placeholder="Phone"
value={employee.phone}
onChange={handleChange}
/>

<input
name="department"
placeholder="Department"
value={employee.department}
onChange={handleChange}
/>

<input
name="designation"
placeholder="Designation"
value={employee.designation}
onChange={handleChange}
/>

<input
name="salary"
placeholder="Salary"
value={employee.salary}
onChange={handleChange}
/>

<input
type="date"
name="doj"
value={employee.doj}
onChange={handleChange}
/>

<button type="submit">Add Employee</button>

</form>

);

}

export default AddEmployee;