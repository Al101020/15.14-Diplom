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
      const DateFrom = objDirection.DateFrom;      // console.log(DateFrom);
      const DateTo = objDirection.DateTo;      // console.log(DateTo);

      let url;

      if (idCityFrom && idCityTo && DateFrom && DateTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.DateFrom}&date_end=${objDirection.DateTo}`;
        // console.log(`?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.DateFrom}&date_end=${objDirection.DateTo}`);
      } else if (idCityFrom && idCityTo && DateFrom) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.DateFrom}`;
        // console.log(`?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}&date_start=${objDirection.DateFrom}`);
      } else if (idCityFrom && idCityTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}`;
        // console.log(`?from_city_id=${objDirection.idCityFrom}&to_city_id=${objDirection.idCityTo}`);
      }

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
