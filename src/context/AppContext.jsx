//  example for Context API
import React, { createContext } from "react";
import { useReducer } from "react";

export const AppContext = createContext();
const initialState = {
  data: [],
  loading: false,
  error: null,
  message: null,
};  
const AppReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_DATA":
      return {
        ...state,
        loading: true,
      };
    case "FETCH_DATA_SUCCESS":
      return {
        ...state,
        loading: false,
        data: action.payload,
        message: null,
      };
    case "FETCH_DATA_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
        message: null,
      };
    case "ADD_DATA":
      return {
        ...state,
        data: [...state.data, action.payload],
        message: null,
      };
    case "DELETE_DATA":
      return {
        ...state,
        data: state.data.filter((item) => item.id !== action.payload),
        message: null,
      };
    case "EDIT_DATA":
      return {
        ...state,
        data: state.data.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
        message: null,
      };
    case "UPDATE_DATA":
      return {
        ...state,
        data: state.data.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
        message: null,
      };
    case "UPDATE_MESSAGE":
      return {
        ...state,
        message: action.payload,
      };
    default:
      return state;
  }
}
export default AppContext;