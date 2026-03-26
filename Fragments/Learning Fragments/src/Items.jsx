const Items = (props) => {
  return (
    <li key={props.foodItems} className="list-group-item kg-item">
      {props.foodItems}
    </li>
  );
};
export default Items;
