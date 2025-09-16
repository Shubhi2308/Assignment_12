import React from "react";
import { useSelector } from "react-redux";
import EmployeeCard from "./EmployeeCard";

function EmployeeList() {
  const employees = useSelector((state) => state.employees);

  return (
    <div className="d-flex flex-wrap justify-content-center">
      {employees.map((emp) => (
        <EmployeeCard key={emp.id} employee={emp} />
      ))}
    </div>
  );
}

export default EmployeeList;
