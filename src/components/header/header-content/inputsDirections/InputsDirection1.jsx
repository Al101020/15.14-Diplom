import { useEffect, useState } from 'react';
import {  useDispatch } from 'react-redux'; // , useSelector
import { cityAdd } from '../../../../reducer/city1Slice';

import Input from './Input/Input1';
import Tooltip1 from './Tooltip1';

// let obj1;

const InputsDirection1 = (props) => {
  //
  // console.log(props);
  //

  const dispatch = useDispatch();

  const [showTooltip, setShowTooltip] = useState(false);
  const [obj1, setObj1] = useState(null); //
  
  const setInputWhereFrom__value = props.setInputWhereFrom;
  
  const inputWhereFrom = props.inputWhereFrom;
 
  const cities = props.cities;
  // console.log(cities);

  const handleChange = (e) => {    // console.log('handleChangeWhere');
    // console.log('внесены изменения');
    setInputWhereFrom__value(e.target.value);
  };

  const props1 = {
    id: 'InputDirection1',
    placeholder: 'От куда',
    funct: {handleChange},
    functShowT: {setShowTooltip},
  };

  useEffect(() => {
  }, [cities]);

  useEffect(() => {
  }, [showTooltip]);

  useEffect(() => {
    if (obj1) {
      dispatch(cityAdd(obj1));
    }
  }, [obj1]);

  const onClickA = (e) => {    
    // //
    // console.log(e.target.parentElement.children[0].textContent);
    // console.log('- начало-onClickA, выбран город -');
    // //
    const target = e.target;
    const li = e.target.parentElement;

    const nameCity = li.children[0].innerHTML;
    const idCity = li.children[1].innerHTML;
    
    setObj1({
      nameCity: nameCity,
      idCity: idCity,     
    }); // присваеваем новое значене obj1 и через useEffect Ложим объект в хранилище
      
        // Подставляем выбранное значение в инпут
    const input = target.closest('.div-input__direction').children[0];
    input.value = nameCity;    // console.log(input);
  }; // console.log('- конец-onClickA -');
  
  return (
    <div className='div-input__direction' style={{ position: 'relative' }}>
      <Input props={props1} />
      { showTooltip && <Tooltip1 
        cities={cities}
        onClickA={onClickA}
        inputWhereFrom={inputWhereFrom}
      /> }
    </div>
  );
};
  
export default InputsDirection1;
