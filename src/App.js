import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import SearchEmployee from "./components/SearchEmployee";
import EmployeeReport from "./components/EmployeeReport";

import EmployeeService from "./services/EmployeeService";

function App() {

    const [employees, setEmployees] = useState([]);

    const [selectedEmployee, setSelectedEmployee] = useState(null);

    // Load Employees
    const loadEmployees = async () => {

        try {

            const response = await EmployeeService.getEmployees();

            setEmployees(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Unable to load employees.");

        }

    };

    useEffect(() => {

        loadEmployees();

    }, []);

    // Edit Employee
    const editEmployee = (employee) => {

        setSelectedEmployee(employee);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    // Clear Selection
    const clearSelection = () => {

        setSelectedEmployee(null);

    };

    // Search Employee
    const searchEmployee = async (searchText) => {

        if (searchText.trim() === "") {

            loadEmployees();

            return;

        }

        try {

            const response = await EmployeeService.searchEmployee(searchText);

            setEmployees(response.data);

        }
        catch (error) {

            console.log(error);

            alert("Search failed.");

        }

    };

    return (

        <div className="container mt-4">

            <div className="text-center mb-4">

                <h2 className="text-primary">
                    Employee Management System
                </h2>

                <hr />

            </div>

            <SearchEmployee
                onSearch={searchEmployee}
            />

            <EmployeeForm
                selectedEmployee={selectedEmployee}
                loadEmployees={loadEmployees}
                clearSelection={clearSelection}
            />

            <EmployeeList
                employees={employees}
                loadEmployees={loadEmployees}
                onEdit={editEmployee}
            />

            <EmployeeReport />

        </div>

    );

}

export default App;