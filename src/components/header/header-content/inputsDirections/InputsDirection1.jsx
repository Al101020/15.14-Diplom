import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux'; // , useSelector
import { cityAdd } from '../../../../reducer/city1Slice';

import Input1 from './Input/Input1';
import Tooltip1 from './Tooltip1';

const InputsDirection1 = (props) => {  // console.log(props);

  const dispatch = useDispatch();

  const [showTooltip, setShowTooltip] = useState(false);
  const [obj1, setObj1] = useState(null);
  
  const setInputWhereFrom__value = props.setInputWhereFrom;
  const inputWhereFrom = props.inputWhereFrom;
  const cities = props.cities;  // console.log(showTooltip);

  useEffect(() => {
  }, [cities]);

  useEffect(() => {
  }, [showTooltip]);

  useEffect(() => {
    if (obj1) {
      dispatch(cityAdd(obj1));
    }
  }, [obj1]);

  const handleChange = (e) => {    // console.log('внесены изменения');
    setInputWhereFrom__value(e.target.value);
  };
  
  const props1 = {
    id: 'InputDirection1',
    placeholder: 'От куда',
    funct: {handleChange},
    functShowT: {setShowTooltip},
    obj1: {obj1},
  };


  const onClickA = () => {    // console.log('- начало-onClickA, выбран город -');
    
    if (cities.length === 0) {
      console.log('- cities.length === 0 -');
      return;
    };

    console.log('- cities.length !== 0 -');
    // //
    // const target = e.target;
    // const li = e.target.parentElement;

    // const nameCity = li.children[0].textContent;
    // const idCity = li.children[1].textContent;
    
    // setObj1({
    //   nameCity: nameCity,
    //   idCity: idCity,     
    // }); // присваеваем новое значене obj1 и через useEffect Ложим объект в хранилище
      
    //     // Подставляем выбранное значение в инпут
    // const input = target.closest('.div-input__direction').children[0];
    // input.value = nameCity;    // console.log(input);
    // console.log('- конец-onClickA -');
  }; // 
  
  return (
    <div className='div-input__direction' style={{ position: 'relative' }}>
      <Input1 props={props1} />
      { showTooltip && <Tooltip1 
        cities={cities}
        onClickA={onClickA}
        inputWhereFrom={inputWhereFrom}
      /> }
    </div>
  );
};
  
export default InputsDirection1;
