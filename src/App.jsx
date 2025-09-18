//steps:
//firsty we create a store
//then wrap app under provider so that all things of store can be accessible globally
//createSlice
//register reducer in store.js
//dispatch action
import React, { useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  Reset,
} from "./features/counter/counterSlice";
import "./App.css";

function App() {
  const [amount, setamount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  //increment
  function handleIncrementClick() {
    dispatch(increment());
  }
  //decrement
  function handleDecrementClick() {
    dispatch(decrement());
  }
  //reset
  function handleResetClick() {
    dispatch(Reset());
  }
  //increment by amount 
  function handleincrementbyamountClick() {
    dispatch(incrementByAmount(amount));
  }
  return (
    <div className="container">
      <button onClick={handleIncrementClick}> + </button>
      <p>Count: {count}</p>
      <button onClick={handleDecrementClick}> - </button>
      <button onClick={handleResetClick}> Reset </button>
      <input
        type="number"
        value={amount}
        placeholder="Please Enter"
        onChange={((e)=> setamount(e.target.value))}
      />
      <button onClick={handleincrementbyamountClick}>
      
        Increment by Amount
      </button>
    </div>
  );
}
export default App;
