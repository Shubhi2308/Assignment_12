import { createSlice } from "@reduxjs/toolkit";
import employeesData from "./db.json";

const employeeSlice = createSlice({
    name: "employees",
    initialState: employeesData.employees,
    reducers: {}
  });
  

export default employeeSlice.reducer;
