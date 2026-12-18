import './trainSearchForm.css';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { dateFrom, dateTo } from '../../../reducer/directionSlice';

import InputsDirection1 from './inputsDirections/InputsDirection1';
import InputsDirection2 from './inputsDirections/InputsDirection2';

import InputDateWhere from './inputData/InputDateWhere';
import InputDateWhereFrom from './inputData/InputDateWhereFrom';

import fetchCity1 from '../../../api/fetchCity1';
import fetchCity2 from '../../../api/fetchCity2';

import fetchDirection from '../../../api/fetchDirection';

import { useNavigate } from 'react-router-dom';

const TrainSearchForm = () => {
  const { cities1 } = useSelector((state) => state.cities1);    // console.log(cities1);
  const { cities2 } = useSelector((state) => state.cities2);    // console.log(cities2);
  
  // useEffect(() => {
  //   if (cities1.length === 0) {
  //     return;
  //   }
  //   console.log(cities1);
  // }, [cities1]);

  // useEffect(() => {
  //   if (cities2.length === 0) {
  //     return;
  //   }
  //   console.log(cities2);
  // }, [cities2]);
  // //

  const { objCity1 } = useSelector((state) => state.objCity1);  // console.log(city1); // undefined
  const { objCity2 } = useSelector((state) => state.objCity2);  // console.log(city2); // undefined
  const { direction } = useSelector((state) => state.direction);
  
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [inputWhereFrom__value, setInputWhereFrom__value] = useState('');
  const [inputWhere__value, setInputWhere__value] = useState('');
  
  // Объект выбраного города
  useEffect(() => {
    if (objCity1 === null) {
      return;
    }    // console.log(objCity1);
  }, [objCity1]);

  useEffect(() => {
    if (objCity2 === null) {
      return;
    }    // console.log(objCity2);
  }, [objCity2]);

  // - direction
  useEffect(() => { 
  }, [direction]);

  // inputWhere__value - Работат
  useEffect(() => {    // console.log(inputWhereFrom__value);
    if (inputWhereFrom__value === '' || inputWhereFrom__value.length === 0) {
      return;
    }; 
    dispatch(fetchCity1(inputWhereFrom__value));
  }, [inputWhereFrom__value, dispatch]);

  useEffect(() => {
    if (inputWhere__value === '' || inputWhere__value.length === 0) {
      return;
    }    
    dispatch(fetchCity2(inputWhere__value));
  }, [inputWhere__value, dispatch]);

  const [inputDateWhereFrom__value, setInputDateWhereFrom__value] = useState('');
  const [inputDateWhere__value, setInputDateWhere__value] = useState('');

  // // - Работат
  useEffect(() => {
    if (inputDateWhereFrom__value === '') {
      return;
    }
    // console.log(inputDateWhereFrom__value);
  }, [inputDateWhereFrom__value]); 
  
  // useEffect(() => {
  //   console.log(inputDateWhere__value);
  // }, [inputDateWhere__value]);

  //
  // const stateCities = useSelector((state) => state.cities);
  // useEffect(() => {
  //   console.log(stateCities);
  // }, [stateCities]);
  //
  
  const handleOnSubmit = (e) => {
    e.preventDefault();

    const objDirection = {
      nameCityFrom: objCity1.nameCity,
      idCityFrom: objCity1.idCity,
      nameCityTo: objCity2.nameCity,
      idCityTo: objCity2.idCity,
      dateFrom: inputDateWhereFrom__value, // inputDateWhereFrom__value
      dateTo: inputDateWhere__value, // inputDateWhere__value
    }    
    // console.log(objDirection);    // console.log(objDirection.DateTo);


        // Теперь нужно сделать запрос fetch
    dispatch(fetchDirection(objDirection));// dispatch(citiesReset());
    dispatch(dateFrom(inputDateWhereFrom__value));
    dispatch(dateTo(inputDateWhere__value));
    navigate('/ChoiceOfTrain'); // Переходим на страницу
  };

  // setInputWhereFrom__value
  return (
    <>
      <form className='form-search' onSubmit={handleOnSubmit}>
        <div className='fields-of-directions'>
          <h4 className='title-form'>Направление</h4>
          <div className='inputs__directions'>
            <InputsDirection1
              setInputWhereFrom={setInputWhereFrom__value} 
              inputWhereFrom={inputWhereFrom__value}
              cities={cities1}
              // objCity1={objCity1}
             />
            <InputsDirection2 
              setInputWhere={setInputWhere__value} 
              inputWhere={inputWhere__value}
              cities={cities2}
             />
          </div>
        </div>
        <div className='dates-of-the-directions'>
          <h4 className='title-form'>Дата</h4>
          <div className='inputs__dates'>
            <InputDateWhereFrom DateWhereFrom={setInputDateWhereFrom__value} />
            <InputDateWhere DateWhere={setInputDateWhere__value} />
          </div>
        </div>
        
        <button type="submit" className='btn_search-form'>
          найти билеты
        </button>
      </form>
    </>
  );
};

export default TrainSearchForm;
