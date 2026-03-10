import React, { useState } from "react";

function EditEmployee({ employee, updateEmployee }) {

const [editData, setEditData] = useState(employee);

const handleChange = (e) => {

setEditData({
...editData,
[e.target.name]: e.target.value
});

};

const handleSubmit = (e) => {

e.preventDefault();
updateEmployee(editData);

};

return(

<form onSubmit={handleSubmit}>

<h2>Edit Employee</h2>

<input name="id" value={editData.id} readOnly/>

<input name="name" value={editData.name} onChange={handleChange}/>

<input name="email" value={editData.email} onChange={handleChange}/>

<input name="phone" value={editData.phone} onChange={handleChange}/>

<input name="department" value={editData.department} onChange={handleChange}/>

<input name="designation" value={editData.designation} onChange={handleChange}/>

<input name="salary" value={editData.salary} onChange={handleChange}/>

<input type="date" name="doj" value={editData.doj} onChange={handleChange}/>

<button type="submit">Update Employee</button>

</form>

);

}

export default EditEmployee;