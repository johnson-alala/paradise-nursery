import {useSelector,useDispatch} from 'react-redux'
import {increaseQty,decreaseQty,removeItem} from '../redux/CartSlice'
import Header from './Header'
import {Link} from 'react-router-dom'

function CartItem(){

const cart = useSelector(state=>state.cart.items)
const dispatch = useDispatch()

const total = cart.reduce((acc,item)=>acc+item.price*item.quantity,0)

return(

<div>

<Header/>

<h2 className="cart-title">Shopping Cart</h2>

{cart.map(item=>(

<div className="cart-card" key={item.id}>

<img src={item.image}/>

<h3>{item.name}</h3>

<p>${item.price}</p>

<button onClick={()=>dispatch(increaseQty(item.id))}>+</button>

{item.quantity}

<button onClick={()=>dispatch(decreaseQty(item.id))}>-</button>

<button onClick={()=>dispatch(removeItem(item.id))}>
Delete
</button>

</div>

))}

<h2>Total: ${total}</h2>

<Link to="/plants">
<button>Continue Shopping</button>
</Link>

<button onClick={()=>alert('Coming Soon')}>
Checkout
</button>

</div>

)
}

export default CartItem