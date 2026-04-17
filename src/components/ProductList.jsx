import {useDispatch} from 'react-redux'
import {addToCart} from '../redux/CartSlice'
import Header from './Header'

const plants=[

{
category:'Air Purifying',
items:[
{id:1,name:'Snake Plant',price:10,image:'https://images.squarespace-cdn.com/content/v1/54fbb611e4b0d7c1e151d22a/1610074066643-OP8HDJUWUH8T5MHN879K/Snake+Plant.jpg?format=1000w?w=500'},
{id:2,name:'Peace Lily',price:15,image:'https://www.mydomaine.com/thmb/N3StDx3PyGbF0Pwafv-P9-qiNZU=/900x0/filters:no_upscale():strip_icc()/1566417254329_20190821-1566417255317-b9314f1d9f7a4668a466c5ffb1913a8f.jpg'}
]
},

{
category:'Succulents',
items:[
{id:3,name:'Aloe Vera',price:8,image:'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500'},
{id:4,name:'Cactus',price:6,image:'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500'}
]
},

{
category:'Indoor Plants',
items:[
{id:5,name:'Rubber Plant',price:20,image:'https://abeautifulmess.com/wp-content/uploads/2023/06/rubbertree-1.jpg'},
{id:6,name:'Fiddle Leaf',price:18,image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4keQAqv__E2h843qbAuRg69KB0efsY-rtpw&s'}
]
}

]

function ProductList(){

const dispatch = useDispatch()

return(

<div>

<Header/>

{plants.map(category=>(

<div key={category.category}>

<h2 className="category">{category.category}</h2>

<div className="grid">

{category.items.map(plant=>(

<div className="card" key={plant.id}>

<img src={plant.image}/>

<h3>{plant.name}</h3>

<p>${plant.price}</p>

<button onClick={()=>dispatch(addToCart(plant))}>
Add to Cart
</button>

</div>

))}

</div>

</div>

))}

</div>

)
}

export default ProductList