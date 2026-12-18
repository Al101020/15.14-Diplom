import { useEffect, useState } from 'react';
import {  useDispatch } from 'react-redux'; // , useSelector
import { cityAdd } from '../../../../reducer/city2Slice';

import Input2 from './Input/Input2';
import Tooltip2 from './Tooltip2';

const InputsDirection2 = (props) => {

  const dispatch = useDispatch();
  
  const [showTooltip, setShowTooltip] = useState(false);
  const [obj2, setObj2] = useState(null);

  const setInputWhere__value = props.setInputWhere;
  const inputWhere = props.inputWhere;
  const cities = props.cities;
  
    useEffect(() => {
  }, [cities]);

  useEffect(() => {
  }, [showTooltip]);

  useEffect(() => {
    if (obj2) {
      dispatch(cityAdd(obj2));
    }
  }, [obj2, dispatch]);
    
  const handleChange = (e) => {
    setInputWhere__value(e.target.value);
  };

  const props2 = {
    id: 'InputDirection2',
    placeholder: 'Куда',
    funct: {handleChange},
    functShowT: {setShowTooltip},
    obj2: {obj2},
  };

  const onClickA = (e) => {
    const nameCity = e.target.parentElement.children[0].textContent;
    const idCity = e.target.parentElement.children[1].textContent;

    setObj2({
      nameCity: nameCity,
      idCity: idCity,     
    }); // присваеваем новое значене obj1 и через useEffect Ложим объект в хранилище

        // Подставляем выбранное значение в инпут
    const input = e.target.closest('.div-input__direction').children[0];
    input.value = nameCity;
    };

  return (
    <div className='div-input__direction' style={{ position: 'relative' }}>
      <Input2 props={props2} />
      { showTooltip && <Tooltip2 
        cities={cities}
        onClickA={onClickA}
        inputWhere={inputWhere}
      /> }
    </div>
  );
};
  
export default InputsDirection2;
