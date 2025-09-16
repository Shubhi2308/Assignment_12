import React from "react";
import { Card } from "react-bootstrap";
import emp1 from "./assests/emp1.jpg";
import emp2 from "./assests/emp2.jpg";
import emp3 from "./assests/emp3.jpg";
import emp4 from "./assests/emp4.jpg";

const images = {
  1: emp1,
  2: emp2,
  3: emp3,
  4: emp4
};

function EmployeeCard({ employee }) {
  return (
    <Card style={{ width: "18rem", margin: "1rem" }}>
      <Card.Img variant="top" src={images[employee.id]} alt={employee.name} style={{ height: "250px", objectFit: "cover" }}/>
      <Card.Body>
        <Card.Title>{employee.name}</Card.Title>
        <Card.Text>
          <strong>Age:</strong> {employee.age} <br />
          <strong>Email:</strong> {employee.email}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default EmployeeCard;
