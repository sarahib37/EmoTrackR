// store.js
import { createStore, combineReducers } from 'redux';
import navReducer from './reducers';

const rootReducer = combineReducers({
  navigation: navReducer,
});

const store = createStore(rootReducer);

export default store;