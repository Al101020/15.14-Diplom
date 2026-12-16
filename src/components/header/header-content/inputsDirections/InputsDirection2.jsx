import { useEffect, useState } from 'react';
import {  useDispatch } from 'react-redux'; // , useSelector
import { cityAdd } from '../../../../reducer/city2Slice';

import Input from './Input/Input1';
import Tooltip2 from './Tooltip2';

// let obj2;

const InputsDirection2 = (props) => {
  //
  // console.log(props);
  //

  const dispatch = useDispatch();
  
  const [showTooltip, setShowTooltip] = useState(false);
  const [obj2, setObj2] = useState(null); //

  const setInputWhere__value = props.setInputWhere;

  const inputWhere = props.inputWhere;

  const cities = props.cities;
  // console.log(cities);

  const handleChange = (e) => {
    setInputWhere__value(e.target.value);
  };

  const props2 = {
    id: 'InputDirection2',
    placeholder: 'Куда',
    funct: {handleChange},
    functShowT: {setShowTooltip},
  };

  useEffect(() => {
  }, [cities]);

  useEffect(() => {
  }, [showTooltip]);

  useEffect(() => {
    if (obj2) {
      dispatch(cityAdd(obj2));
    }
  }, [obj2]);

  const onClickA = (e) => {    // console.log('- начало-onClickA -');
    const target = e.target;
    const li = e.target.parentElement;

    const nameCity = li.children[0].innerHTML;
    const idCity = li.children[1].innerHTML;
    
    setObj2({
      nameCity: nameCity,
      idCity: idCity,     
    }); // присваеваем новое значене obj1 и через useEffect Ложим объект в хранилище

    // obj2 = {
    //   nameCity: nameCity,
    //   idCity: idCity,     
    // }; // присваеваем новое значене obj1 и через useEffect Ложим объект в хранилище
      
        // Подставляем выбранное значение в инпут
    const input = target.closest('.div-input__direction').children[0];
    input.value = nameCity;    // console.log(input);
    };    // console.log('- конец-onClickA -');

  return (
    <div className='div-input__direction' style={{ position: 'relative' }}>
      <Input props={props2} />
      { showTooltip && <Tooltip2 
        cities={cities}
        onClickA={onClickA}
        inputWhere={inputWhere}
      /> }
    </div>
  );
};
  
export default InputsDirection2;
