import { createSlice } from '@reduxjs/toolkit';// import fetchCity from '../api/fetchCity';
import fetchCity1 from '../api/fetchCity1';

const initialState = {
  cities1: [],
  isLoading: false,
  isError: false,
  error: '',
  theSearchIsEqualToZero: false,
};

const citiesSlice1 = createSlice({
  name: 'citiesSearch1',
  initialState,
  reducers: {
    clearError: (state) => {
      state.isError = false;
      state.error = '';
    },
    citiesArr: (state, action) => {
      state.cities1 = action.payload;
      console.log(action.payload);
    },
    citiesReset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Обработка начала загрузки (pending)
      .addCase(fetchCity1.pending, (state) => {        // console.log('Обработка начала загрузки (pending)');
        state.theSearchIsEqualToZero = false; // обнуляем
        state.isLoading = true;
        state.isError = false; // Сбрасываем флаг ошибки при новом запросе
        state.error = '';
      })
      // Обработка успешной загрузки (fulfilled)
      .addCase(fetchCity1.fulfilled, (state, action) => { // console.log('Обработка успешной загрузки (fulfilled)');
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

        state.cities1 = action.payload;
      })
      // Обработка ошибки (rejected)
      .addCase(fetchCity1.rejected, (state, action) => {
        console.log('Обработка ошибки (rejected)');
        state.isLoading = false;
        state.isError = true;
        state.error = action.payload || 'Something went wrong';
      });
  },
});

export const { clearError, citiesArr, citiesReset } = citiesSlice1.actions;
export default citiesSlice1.reducer;
