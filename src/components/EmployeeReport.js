import React, { useEffect, useState } from "react";
import EmployeeService from "../services/EmployeeService";

const EmployeeReport = () => {

    const [employees, setEmployees] = useState([]);
    const [filteredEmployees, setFilteredEmployees] = useState([]);

    const [name, setName] = useState("");
    const [profession, setProfession] = useState("");
    const [age, setAge] = useState("");
    const [salary, setSalary] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {

        try {

            const response = await EmployeeService.getEmployees();

            setEmployees(response.data);
            setFilteredEmployees(response.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const filterEmployees = () => {

        let result = [...employees];

        if (name !== "") {

            result = result.filter(x =>
                x.name.toLowerCase().includes(name.toLowerCase())
            );

        }

        if (profession !== "") {

            result = result.filter(x =>
                x.profession.toLowerCase().includes(profession.toLowerCase())
            );

        }

        if (age !== "") {

            result = result.filter(x =>
                x.age === Number(age)
            );

        }

        if (salary !== "") {

            result = result.filter(x =>
                x.salary >= Number(salary)
            );

        }

        setFilteredEmployees(result);

    };

    const clearFilter = () => {

        setName("");
        setProfession("");
        setAge("");
        setSalary("");

        setFilteredEmployees(employees);

    };

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-success text-white">

                    <h4 className="mb-0">
                        Employee Report
                    </h4>

                </div>

                <div className="card-body">

                    <div className="row mb-3">

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                placeholder="Employee Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />

                        </div>

                        <div className="col-md-3">

                            <input
                                className="form-control"
                                placeholder="Profession"
                                value={profession}
                                onChange={(e) => setProfession(e.target.value)}
                            />

                        </div>

                        <div className="col-md-2">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Age"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                            />

                        </div>

                        <div className="col-md-2">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Min Salary"
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                            />

                        </div>

                        <div className="col-md-2">

                            <button
                                className="btn btn-primary me-2"
                                onClick={filterEmployees}
                            >
                                Search
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={clearFilter}
                            >
                                Clear
                            </button>

                        </div>

                    </div>

                    <table className="table table-bordered table-hover">

                        <thead className="table-dark">

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Age</th>

                                <th>Profession</th>

                                <th>Salary</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredEmployees.length === 0 ?

                                    (

                                        <tr>

                                            <td
                                                colSpan="5"
                                                className="text-center"
                                            >

                                                No Records Found

                                            </td>

                                        </tr>

                                    )

                                    :

                                    (

                                        filteredEmployees.map(emp => (

                                            <tr key={emp.id}>

                                                <td>{emp.id}</td>

                                                <td>{emp.name}</td>

                                                <td>{emp.age}</td>

                                                <td>{emp.profession}</td>

                                                <td>₹ {emp.salary}</td>

                                            </tr>

                                        ))

                                    )

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};

export default EmployeeReport;