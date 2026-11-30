import { createSlice } from '@reduxjs/toolkit';// import fetchCity from '../api/fetchCity';
import FetchCity from '../api/FetchCity';

const initialState = {
  cities: [],
  isLoading: false,
  isError: false,
  error: '',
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
      .addCase(FetchCity.pending, (state) => {        // console.log('Обработка начала загрузки (pending)');
        state.isLoading = true;
        state.isError = false; // Сбрасываем флаг ошибки при новом запросе
        state.error = '';
      })
      // Обработка успешной загрузки (fulfilled)
      .addCase(FetchCity.fulfilled, (state, action) => {        // console.log('Обработка успешной загрузки (fulfilled)');
        state.isLoading = false;
        state.isError = false;
        if (action.payload === undefined) {
          return;
        }
        state.cities = action.payload;
      })
      // Обработка ошибки (rejected)
      .addCase(FetchCity.rejected, (state, action) => {
        console.log('Обработка ошибки (rejected)');
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload || 'Something went wrong';
      });
  },
});

export const { clearError, citiesArr, citiesReset } = citiesSlice.actions;
export default citiesSlice.reducer;