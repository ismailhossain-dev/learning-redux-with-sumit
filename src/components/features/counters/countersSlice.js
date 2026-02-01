import { createSlice } from "@reduxjs/toolkit";

//redux code
const initialState = [
  //index 0
  {
    id: 1,
    value: 0,
  },
  //index 1
  {
    id: 2,
    value: 0,
  },
];

const counterSlice = createSlice({
  //folder name te dile bhalo hoy name e
  name: "counters",
  initialState,
  //reducers er mardome multiple function leka jay
  reducers: {
    //increment a function
    increment: (state, action) => {
      //array index take bahir kortesi jemon 1data  index 0
      const counterIndex = state.findIndex((c) => c.id === action.payload);
      //we are doing sums value
      //redux return korthe hoy na just muted kore dile hoy
      state[counterIndex].value++;
    },
    //second function
    decrement: (state, action) => {
      //sate id sathe jodi action id match kore
      const counterIndex = state.findIndex((c) => c.id === action.payload);
      state[counterIndex].value--;
    },
  },
});
//createSlice sob gola reducers confined kore ekta reducer banache
export default counterSlice.reducer;

//43minute
//ekta jethoto amra default export korsi and er golo named export korbo
export const { increment, decrement } = counterSlice.actions;
