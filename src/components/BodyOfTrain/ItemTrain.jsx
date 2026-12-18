import train from '../../assets/train.svg'; // import logo from '../../assets/logo.svg';

const ItemTrain = (props) => {//   console.log(props);
  
  const items = props.items;
  // console.log(items);

  return (
    <>
      {items && items.map((item, index) => {
        
        const millisecondsDepartureFrom = item.departure.from.datetime;
        const objDateFrom = new Date(millisecondsDepartureFrom);
        // console.log('Дата - ' + objDateFrom.toDateString()); // Дата - Thu Jan 22 1970
        // console.log('Время - ' + objDateFrom.toTimeString()); // Время - 05:04:21 GMT+1000 (Владивосток, стандартное время)
        // console.log('Год - ' + objDateFrom.getFullYear()); // 1970

        return (
          <div className='item-train' key={index}>
            <div className='train'>
              <img src={train} alt='train' className='image-train'></img>
              <div className='name-train'>{item.departure.train.name}</div>
              <div className='info-train'>
                <p>{item.departure.from.city.name} → </p>
                <p>{item.departure.to.city.name}</p>
              </div>
            </div>
            <div className='time-train'>
              <div className='info-train'>
                <p>{item.departure.from.datetime}</p>
                <p><strong>{objDateFrom.toDateString()}</strong></p>
                <p>{item.departure.from.city.name} → </p>
              </div>
            </div>
            <div className='price-train'>
              <div className='price-train-line'><div>Сидячий</div><div>Сидячий</div></div>
              <div className='price-train-line'><div>Плацкарт</div></div>
              <div className='price-train-line'><div>Купе</div></div>
              <button>Выбрать места</button>
            </div>
          </div>
        );
      })}
    </>
  );
};
  
export default ItemTrain;
