import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Fooditems from "./Components/Fooditems";
import ErrorMessage from "./ErrorMessage";

function App() {
  let fooditems = ["Daal", "Green Vegetable", "Roti", "Milk", "Salad"];
  return (
    <React.Fragment>
      <h1 className="food-heading">Healthy food</h1>
      <ErrorMessage items={fooditems}></ErrorMessage>
      <Fooditems items={fooditems} />
    </React.Fragment>
  );
}

export default App;
