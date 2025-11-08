import { useState,useEffect} from "react";
import { Card,Button } from "react-bootstrap";
import { useDispatch , useSelector} from "react-redux";
import { add } from "../store/cartSlice";
import { getProducts } from "../store/ProductApislice";
import Alert from 'react-bootstrap/Alert';
import StatusCode from "../utils/StatusCode";

const Product=()=>{
const dispatch = useDispatch([]);
const {data: products, status} = useSelector(state => state.products)
// const [products, getProducts] =useState([]);
useEffect(()=>{
   //api
  //  fetch('https://fakestoreapi.com/products')
  //  .then(data=>data.json())
  //  .then(result=>getProducts(result))
  //dispatch a action for fetchProducts

   dispatch(getProducts());
},[dispatch]);

if(status===StatusCode.LOADING){
    return <p>Loading....</p>
}
if(status===StatusCode.ERROR){
    return <Alert key="danger" variant="danger"><p>Something went wrong! Try again later</p></Alert>
}
const addToCart=(product)=>{
    //dispatch a add action
   dispatch(add(product));
}
const cards = products.map(product => {
  return (
    <div key={product.id} className="col-md-3" style={{ marginBottom: '10px' }}>
      <Card className="h-100">
        <div className="text-center">
          <Card.Img variant="top" src={product.image} style={{ width: '100px', height: '130px' }} />
        </div>
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Text>INR: {product.price}</Card.Text>
        </Card.Body>
        <Card.Footer style={{ background: 'white' }}>
          <Button variant="primary" onClick={()=>addToCart(product)}>Add To Cart</Button>
        </Card.Footer>
      </Card>
    </div>
  );
});

    return(
        <>
        <center>
               <h1>Product Dashboard</h1>
               <div className="row">
                {cards}
                </div>
        </center>
      
        </>
    )
}
export default Product;