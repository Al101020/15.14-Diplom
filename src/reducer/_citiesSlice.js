import { createSlice } from '@reduxjs/toolkit';// import fetchCity from '../api/fetchCity';
import fetchCity from '../api/_fetchCity';

const initialState = {
  // cities: [],
  //
  cities1: [],
  cities2: [],
  //
  isLoading: false,
  isError: false,
  error: '',
  theSearchIsEqualToZero: false,
};

const citiesSlice = createSlice({
  name: 'citiesSearch',
  initialState,
  reducers: {
    clearError: (state) => {
      state.isError = false;
      state.error = '';
    },
    citiesArr: (state, action) => {
      state.cities = action.payload;
      console.log(action.payload);
    },
    citiesReset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Обработка начала загрузки (pending)
      .addCase(fetchCity.pending, (state) => {        // console.log('Обработка начала загрузки (pending)');
        state.theSearchIsEqualToZero = false; // обнуляем
        state.isLoading = true;
        state.isError = false; // Сбрасываем флаг ошибки при новом запросе
        state.error = '';
      })
      // Обработка успешной загрузки (fulfilled)
      .addCase(fetchCity.fulfilled, (state, action) => { // console.log('Обработка успешной загрузки (fulfilled)');
        state.isLoading = false;
        state.isError = false;
        
        if (action.payload === undefined) {
          console.log('action.payload === undefined');
          return;
        }
        if (action.payload.length === 0) {
          // console.log('action.payload.length === 0');
          state.theSearchIsEqualToZero = true;
        };        

        state.cities = action.payload;
      })
      // Обработка ошибки (rejected)
      .addCase(fetchCity.rejected, (state, action) => {
        console.log('Обработка ошибки (rejected)');
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload || 'Something went wrong';
      });
  },
});

export const { clearError, citiesArr, citiesReset } = citiesSlice.actions;
export default citiesSlice.reducer;