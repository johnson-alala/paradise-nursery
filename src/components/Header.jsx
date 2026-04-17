import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header(){

const cart = useSelector(state=>state.cart.items)

const total = cart.reduce((acc,item)=>acc+item.quantity,0)

return(

<nav className="navbar">

<h2>🌱 Paradise Nursery</h2>

<div>

<Link to="/">Home</Link>
<Link to="/plants">Plants</Link>
<Link to="/cart">🛒 {total}</Link>

</div>

</nav>

)
}

export default Header