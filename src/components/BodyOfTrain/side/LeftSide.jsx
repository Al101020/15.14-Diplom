import { useSelector } from 'react-redux'; // useDispatch, 

const LeftSide = () => {
  //
  const dateFrom = useSelector((state) => state.direction.dates.from);
  const dateTo = useSelector((state) => state.direction.dates.to);
  // console.log(dateFrom + ' - ' + dateTo);

  const { direction } = useSelector((state) => state.direction);
  // console.log(direction);
  //
  return (
    <div className='left-side'>
        <div className='selection-panel'>
          <div className='selection-panel-dates'>
            <p>Дата поездки</p>
            <input 
              type='date'
              defaultValue={dateFrom}
                />
            <p>Дата возвращения</p>
            <input 
              type='date'
              defaultValue={dateTo}
                />
          </div>
          <div className='selection-panel-place'>
            <div>Купе</div><div></div><div></div>
            <div>Плацкарт</div><div></div><div></div>
            <div>Сидячий</div><div></div><div></div>
            <div>Люкс</div><div></div><div></div>
            <div>WiFi</div><div></div><div></div>
            <div>Экспресс</div><div></div><div></div>
          </div>
          <div className='selection-panel-cost'>
            <div>Стоимость</div><div></div><div></div>
          </div>
          <div className='selection-panel-there'>
            <div>Туда</div><div></div><div></div>
          </div>
          <div className='selection-panel-back'>
            <div>Обратно</div><div></div><div></div>
          </div>
        </div>
      </div>
  );
};

export default LeftSide;
