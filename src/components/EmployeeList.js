import React, { useState } from "react";
import EmployeeService from "../services/EmployeeService";

const EmployeeList = ({ employees, loadEmployees, onEdit }) => {

    const [salary, setSalary] = useState("");
    const [selectedId, setSelectedId] = useState(null);

    const deleteEmployee = async (id) => {

        const confirmDelete = window.confirm("Are you sure you want to delete this employee?");

        if (!confirmDelete)
            return;

        try {

            await EmployeeService.deleteEmployee(id);

            alert("Employee deleted successfully.");

            loadEmployees();

        }
        catch (error) {

            console.log(error);

            alert("Unable to delete employee.");

        }

    };

    const editEmployee = (employee) => {

        onEdit(employee);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    const updateSalary = async (id) => {

        if (salary === "") {

            alert("Please enter salary.");

            return;

        }

        try {

            await EmployeeService.updateSalary(id, salary);

            alert("Salary updated successfully.");

            setSalary("");

            setSelectedId(null);

            loadEmployees();

        }
        catch (error) {

            console.log(error);

            alert("Unable to update salary.");

        }

    };

    return (

        <div className="card shadow mt-4">

            <div className="card-header bg-dark text-white">

                <h4 className="mb-0">
                    Employee List
                </h4>

            </div>

            <div className="card-body">

                <table className="table table-bordered table-hover">

                    <thead className="table-primary">

                        <tr>

                            <th>ID</th>

                            <th>Name</th>

                            <th>Age</th>

                            <th>Profession</th>

                            <th>Salary</th>

                            <th width="320">
                                Action
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {employees.length === 0 ?

                            (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center"
                                    >

                                        No Employees Found

                                    </td>

                                </tr>

                            )

                            :

                            (

                                employees.map((employee) => (

                                    <tr key={employee.id}>

                                        <td>{employee.id}</td>

                                        <td>{employee.name}</td>

                                        <td>{employee.age}</td>

                                        <td>{employee.profession}</td>

                                        <td>₹ {employee.salary}</td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() => editEmployee(employee)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm me-2"
                                                onClick={() => deleteEmployee(employee.id)}
                                            >
                                                Delete
                                            </button>

                                            {selectedId === employee.id ?

                                                (

                                                    <>

                                                        <input
                                                            type="number"
                                                            className="form-control d-inline w-25 me-2"
                                                            placeholder="Salary"
                                                            value={salary}
                                                            onChange={(e) => setSalary(e.target.value)}
                                                        />

                                                        <button
                                                            className="btn btn-success btn-sm"
                                                            onClick={() => updateSalary(employee.id)}
                                                        >
                                                            Save
                                                        </button>

                                                    </>

                                                )

                                                :

                                                (

                                                    <button
                                                        className="btn btn-primary btn-sm"
                                                        onClick={() => setSelectedId(employee.id)}
                                                    >
                                                        Add Salary
                                                    </button>

                                                )

                                            }

                                        </td>

                                    </tr>

                                ))

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default EmployeeList;