//root file redux ekane amra redux er main store kaj korbo

import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../components/features/counters/countersSlice";
//ekane sob states take raktesi
const store = configureStore({
  //store option gola divo
  //jotho gola feature asbe redux er countersSlice and aro ornanno jaygay teke ekane add korbo
  reducer: {
    //amra object er first counters name amdder moner motho dite parbo
    counters: counterReducer,
  },
});

export default store;
