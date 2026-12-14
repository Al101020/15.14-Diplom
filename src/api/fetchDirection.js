import { createAsyncThunk } from '@reduxjs/toolkit';

const fetchDirection = createAsyncThunk(
  'directionSearch/fetchDirection',
  async (objDirection, thunkAPI) => {
    
    try {
      if (!objDirection) {
        console.log('Объекта objDirection НЕТ');
      }

      // console.log(objDirection);
      const idCityFrom = objDirection.idCityFrom;      // console.log(idCityFrom);
      const idCityTo = objDirection.idCityTo;      // console.log(idCityTo);
      const dateFrom = objDirection.dateFrom;      // console.log(dateFrom);
      const dateTo = objDirection.dateTo;      // console.log(dateTo);

      let url;

      if (idCityFrom && idCityTo && dateFrom && dateTo) {
        // console.log(dateFrom + ' - ' + dateTo);
        // console.log(dateFrom + ' и ' + dateFrom);
// url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${idCityFrom}&to_city_id=${idCityTo}&date_start=${dateFrom}&date_end=${dateTo}`;
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${idCityFrom}&to_city_id=${idCityTo}&date_start=${dateFrom}&date_end=${dateTo}`;
      } else if (idCityFrom && idCityTo && dateFrom) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${idCityFrom}&to_city_id=${idCityTo}&date_start=${dateFrom}`;
      } else if (idCityFrom && idCityTo && dateTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${idCityFrom}&to_city_id=${idCityTo}&date_start=${dateFrom}`;
      } else if (idCityFrom && idCityTo) {
        url = `https://students.netoservices.ru/fe-diplom/routes?from_city_id=${idCityFrom}&to_city_id=${idCityTo}`;
      }
// console.log(`?from_city_id=${idCityFrom}&to_city_id=${idCityTo}`);
// console.log(`?from_city_id=${idCityFrom}&to_city_id=${idCityTo}&date_start=${dateFrom}`);
// console.log(`?from_city_id=${idCityFrom}&to_city_id=${idCityTo}&date_start=${dateFrom}&date_end=${dateTo}`);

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
