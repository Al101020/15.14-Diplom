import { configureStore } from '@reduxjs/toolkit';// import { combineReducers } from 'redux';
import cities1Reducer from '../reducer/citiesSlice1';
import citiesReducer2 from '../reducer/citiesSlice2';
import directionReducer from '../reducer/directionSlice';
import city1Reducer from '../reducer/city1Slice';
import city2Reducer from '../reducer/city2Slice';

const store = configureStore({
  reducer: {
    // cities: citiesReducer,
    cities1: cities1Reducer,
    cities2: citiesReducer2,
    direction: directionReducer,
    objCity1: city1Reducer,
    objCity2: city2Reducer,
  },
});

//
// console.log(store.getState());
//

export default store;