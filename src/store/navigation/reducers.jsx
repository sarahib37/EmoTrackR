// reducer.js
import { SET_ACTIVE_NAV } from "./actions";

const initialState = {
  activeNav: 'home', // default active navigation item
};

const navReducer = (state = initialState, action) => {
  if (action.type === SET_ACTIVE_NAV) {
    return {
      ...state,
      activeNav: action.payload,
    };
  }
  // Add more if-else statements for other actions as needed

  return state; // return the current state if no action matches
};

export default navReducer;