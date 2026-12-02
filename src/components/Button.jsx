const Button = ({ handleClick, text, type, active }) => (
  <button className={`btn btn-${type}${active ? ' active' : ''}`} onClick={handleClick}>
    {text}
  </button>
)

export default Button
