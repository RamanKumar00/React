import style from "./Item.module.css";
const Items = (props) => {
  return (
    <li key={props.foodItems} className="list-group-item kg-item">
      <span className="kg-span">{props.foodItems}</span>
    </li>
  );
};
export default Items;
