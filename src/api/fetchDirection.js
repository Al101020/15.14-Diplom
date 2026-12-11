import { createAsyncThunk } from '@reduxjs/toolkit';

const fetchDirection = createAsyncThunk(
  'directionSearch/fetchDirection',
  async (objDirection, thunkAPI) => {
    
    try {
      if (!objDirection) {
        console.log('Объекта objDirection НЕТ');
      }

      const idCityFrom = objDirection.idCityFrom;      // console.log(idCityFrom);
      const idCityTo = objDirection.idCityTo;      // console.log(idCityTo);
      const dateFrom = objDirection.DateFrom;      // console.log(DateFrom);
      const dateTo = objDirection.DateTo;      // console.log(DateTo);

      let url;

      if (idCityFrom && idCityTo && dateFrom && dateTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.dateFrom}&date_end=${objDirection.dateTo}`;
      } else if (idCityFrom && idCityTo && dateFrom) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.dateFrom}`;
      } else if (idCityFrom && idCityTo && dateTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.dateFrom}`;
      } else if (idCityFrom && idCityTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}`;
      }
// console.log(`?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}`);
// console.log(`?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.DateFrom}`);
// console.log(`?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.DateFrom}&date_end=${objDirection.DateTo}`);

      const response = 
      await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      } else {
        const data = await response.json();
        // if(data === '' || data.length === 0) {// console.log('1111111');
        //   return;
        // }
        // console.log(data);
        return data;
      }
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export default fetchDirection;
