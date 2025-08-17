const Ingredient = ({ ingredient, onClick, type }) => {
  return (
    <li style={{ backgroundColor: ingredient.color }}>
      {ingredient.name}
      {type === "list" && (
        <button onClick={() => onClick(ingredient)}>+</button>
      )}
      {type === "stack" && (
        <button onClick={onClick}>X</button>
      )}
    </li>
  )
}

export default Ingredient