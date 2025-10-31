import React, { useState } from "react";
import { Button, Form, Card, Row, Col } from "react-bootstrap";
import Swal from "sweetalert2";

function Calculators() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (operator) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) {
      setResult("Please enter valid numbers");
      return;
    }

    let res = 0;
    switch (operator) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res =a / b ; "Cannot divide by 0";
        break;
      default:
        res = "";
    }

    setResult(res);

    Swal.fire("Result", `The result is: ${res}`, "success");
  };

  const clear = () => {
    setNum1("");
    setNum2("");
    setResult("");
  };

  return (
<Card
  className="p-4 shadow-lg mx-auto"
  style={{
    maxWidth: "500px",
    marginTop: "80px",
    borderRadius: "15px",
    backgroundColor: "#a2abb4ff",
  }}
>
  <h4 className="text-center mb-4">Calculator</h4>

  <Form>

<div style={{padding:'6px'}}>
        <input style={{borderRadius:'5px', width:'450px'}} type="number" placeholder="Enter the First Number" value={num1} onChange={(e) => setNum1(e.target.value)}></input>
    
</div >
<div style={{padding:'6px'}}>
        <input style={{borderRadius:'5px', width:'450px'}} type="number" placeholder="Enter second number" value={num2} onChange={(e) => setNum2(e.target.value)}></input>
    
</div>

<div style={{padding:'10px',}}>
        <Row className="mb-4 text-center g-2">
          <Col>
            <Button
              variant="success"
              onClick={() => calculate("+")}
              className="w-10 py-2"
            >
              ADDITION
            </Button>
          </Col>
          <Col>
            <Button
              variant="success"
              onClick={() => calculate("-")}
              className="w-10 py-2"
            >
              SUBTRACT
            </Button>
          </Col>
        </Row>
    
        <Row className="mb-4 text-center g-3">
          <Col>
            <Button
              variant="success"
              onClick={() => calculate("*")}
              className="w-12 py-2"
            >
              MULTIPLY
            </Button>
          </Col>
          <Col>
            <Button
              variant="success"
              onClick={() => calculate("/")}
              className="w-10 py-2"
            >
              DIVIDE
            </Button>
          </Col>
        </Row>
    
</div>
    <div className="text-center">
      <Button
        variant="success"
        onClick={clear}
        className="px-5 py-2 mt-2"
        style={{ borderRadius: "10px" }}
      >
        Clear
      </Button>
    </div>
  </Form>
</Card>
  );
}

export default Calculators;
