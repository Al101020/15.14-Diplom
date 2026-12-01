const ItemTrain = (props) => {//   console.log(props);
  
  const items = props.items;//   console.log(items);
  return (
    <>
      {items && items.map((item, index) => <div className='item-train' key={index}>{item.departure.train.name}</div>)}
    </>
  );
};
  
export default ItemTrain;
