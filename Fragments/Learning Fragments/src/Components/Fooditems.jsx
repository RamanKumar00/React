import Items from "../Items";
const Fooditems = ({ items }) => {
  return (
    <ul className="list-group">
      {items.map((item) => (
        <Items key={item} foodItems={item} />
      ))}
    </ul>
  );
};
export default Fooditems;
