import React, { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";

const EmployeeForm = ({
    selectedEmployee,
    loadEmployees,
    clearSelection
}) => {

    const [employee, setEmployee] = useState({
        id: 0,
        name: "",
        age: "",
        profession: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (selectedEmployee) {

            setEmployee({
                id: selectedEmployee.id,
                name: selectedEmployee.name,
                age: selectedEmployee.age,
                profession: selectedEmployee.profession
            });

        }
        else {

            resetForm();

        }

    }, [selectedEmployee]);

    const resetForm = () => {

        setEmployee({
            id: 0,
            name: "",
            age: "",
            profession: ""
        });

    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee((prev) => ({
            ...prev,
            [name]: value
        }));

    };

    const saveEmployee = async (e) => {

        e.preventDefault();

        if (employee.name.trim() === "") {
            alert("Employee Name is required.");
            return;
        }

        if (employee.age === "" || employee.age <= 0) {
            alert("Please enter a valid Age.");
            return;
        }

        if (employee.profession.trim() === "") {
            alert("Profession is required.");
            return;
        }

        try {

            setLoading(true);

            if (employee.id === 0) {

                await EmployeeService.addEmployee({
                    name: employee.name,
                    age: Number(employee.age),
                    profession: employee.profession
                });

                alert("Employee added successfully.");

            }
            else {

                await EmployeeService.updateEmployee({
                    id: employee.id,
                    name: employee.name,
                    age: Number(employee.age),
                    profession: employee.profession
                });

                alert("Employee updated successfully.");

            }

            await loadEmployees();

            resetForm();

            clearSelection();

        }
        catch (error) {

            console.log(error);

            alert("Something went wrong.");

        }
        finally {

            setLoading(false);

        }

    };

    const cancelEdit = () => {

        resetForm();

        clearSelection();

    };

    return (

        <div className="card shadow">

            <div className="card-header bg-primary text-white">

                <h4 className="mb-0">

                    {employee.id === 0
                        ? "Add Employee"
                        : "Edit Employee"}

                </h4>

            </div>

            <div className="card-body">

                <form onSubmit={saveEmployee}>

                    <div className="mb-3">

                        <label className="form-label">

                            Employee Name

                        </label>

                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            placeholder="Enter Employee Name"
                            value={employee.name}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">

                            Age

                        </label>

                        <input
                            type="number"
                            className="form-control"
                            name="age"
                            placeholder="Enter Age"
                            value={employee.age}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">

                            Profession

                        </label>

                        <input
                            type="text"
                            className="form-control"
                            name="profession"
                            placeholder="Enter Profession"
                            value={employee.profession}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        className="btn btn-success me-2"
                        disabled={loading}
                        type="submit"
                    >

                        {loading
                            ? "Please Wait..."
                            : employee.id === 0
                                ? "Save Employee"
                                : "Update Employee"}

                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={cancelEdit}
                    >

                        Clear

                    </button>

                </form>

            </div>

        </div>

    );

};

export default EmployeeForm;