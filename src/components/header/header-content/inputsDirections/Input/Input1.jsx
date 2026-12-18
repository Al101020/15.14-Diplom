import {  useDispatch } from 'react-redux'; // , useSelector
import { citiesReset } from '../../../../../reducer/citiesSlice1';

function Input1(props) {
  const dispatch = useDispatch();

  const funct = props.props.funct.handleChange;
  const functShowT = props.props.functShowT;

  // Обработчик: показать подсказку при получении фокуса
  const handleFocus = () => {
    functShowT.setShowTooltip(true);
  };

    // Обработчик: скрыть подсказку при потере фокуса
  const handleBlur = () => {
    setTimeout(() => {
      functShowT.setShowTooltip(false);
      dispatch(citiesReset());      // console.log(cities);
    }, 150);
  };

  return (
    <>
      <input
          name='InputDirection'
          id={props.props.id}
          type='text'
          className='input__direction' 
          placeholder={props.props.placeholder}
          onChange={funct}
          maxLength='25'
          required
          autoComplete='off'

          onFocus={handleFocus}
          onBlur={handleBlur}
        />
    </>
  );
};

export default Input1;
