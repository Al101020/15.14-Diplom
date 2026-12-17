import {  useSelector } from 'react-redux'; // useDispatch,
import './tooltip.css';
import Loading from '../../../Loading/Loading';


const Tooltip1 = (props) => {
  console.log(props);
  // Достали всё из Пропс
  const cities = props.cities;
  const onClickA = props.onClickA;  // console.log(onClickA);
  const inputWhereFrom = props.inputWhereFrom

  const { isLoading, isError, error } = useSelector(state => state.cities1);
  const { theSearchIsEqualToZero } = useSelector(state => state.cities1);

  if (theSearchIsEqualToZero) {
    return (
      <div className='tooltip'>
        <div style={{color: 'red'}}>Ничего не найдено</div>
      </div>    
    );
  } else if (isLoading) {
    return (
      <div className='tooltip'>
        <Loading />
      </div>    
    );
  } else if (isError) {
    return (
      <div className='tooltip'>
        <div>{error}</div>
      </div>    
    );
  } else if (cities.length === 0 && inputWhereFrom === '') {
    // console.log('cities.lenght === 0');    // console.log('cities.lenght === 0');
    // console.log(inputWhereFrom);
    return (
      <div className='tooltip'>
        <div className='tooltip__info'>Начните вводить</div>
      </div>
    );    
  } else if (cities.length === 0 && inputWhereFrom !== '') {
    // console.log('cities.lenght === 0');    // console.log('cities.lenght === 0');
    // console.log(inputWhereFrom);
    return (
      <div className='tooltip'>
        <div className='tooltip__info'>Можете продолжить</div>
      </div>
    );    
  } else if (cities.length > 0 ) {    // console.log(cities);
    return (
      <ul className='tooltip'>
        {cities.map((city, idC) => (
          <li key={idC}>
            <div
              className='tooltip__city-name'
              id={city.id} 
              onClick={onClickA}
              >{city.name}</div>
            <div style={{ display: 'none' }}>{city._id}</div>
          </li>
        ))}
      </ul> 
    );
  } else {
    console.log('Else');
    return (
      <div className='tooltip'>
        <div style={{color: 'red'}}>!!!!! - последняя Else</div>
      </div>
    );
  }
//   if (theSearchIsEqualToZero) {
//     return (
//       <div className='tooltip'>
//         <div style={{color: 'red'}}>Ничего не найдено</div>
//       </div>    
//     );
//   } else if (isLoading) {
//     return (
//       <div className='tooltip'>
//         <Loading />
//       </div>    
//     );
//   } else if (isError) {
//     return (
//       <div className='tooltip'>
//         <div>{error}</div>
//       </div>    
//     );
//   } else if (cities.length === 0 ) {
//     return (
//       <div className='tooltip'>
//         <div className='tooltip__info'>Начните вводить</div>
//       </div>    
//     );
//   } else if (cities.length > 0 ) {    // console.log(cities);
//     return (
//       <ul className='tooltip'>
//         {cities.map((city, idC) => (
//           <li key={idC}>
//             <div
//               className='tooltip__city-name'
//               id={city.id} 
//               onClick={onClickA}
//               >{city.name}</div>
//             <div style={{ display: 'none' }}>{city._id}</div>
//           </li>
//         ))}
//       </ul> 
//     );
//   } else {
//     return (
//       <>
//         <p>Сработала последняя "Else"</p>
//       </>
//     );
//   };
};

export default Tooltip1;
