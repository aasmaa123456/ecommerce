import React, { useContext } from 'react'
import './ProductDisplay.css'
import Product from '../../Pages/Product'
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';
const ProductDisplay = (props) => {
  const {product} = props;
  const {addToCart}=useContext(ShopContext);
  return (
    <div className= 'productdisplay'>
      <div className="productdisplay-left">
        <div className="productdiplay-img-list">
            <img src={product.image} alt=" " />
            <img src={product.image} alt=" " />
            <img src={product.image} alt=" " />
            <img src={product.image} alt=" " />
        </div>
        <div className="productdisplay-img">
            <img className='productdisplay-main-img' src={product.image} alt="" />
        </div>
      </div>
      <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className="productdisplay-right-stars">
              <img src={star_icon} alt="" />
              <img src={star_icon} alt="" />
              <img src={star_icon} alt="" />
              <img src={star_icon} alt="" />
              <img src={star_dull_icon} alt="" />
              <p>(122)</p>
            </div>
            <div className="productdisplay-right-prices">
              <div className="productdisply_right-price-old">${product.old_price}</div>
              <div className="productdisply_right-price-new">${product.new_price}</div>
            </div>
            <div><p>A lightweight, knitted pullover shirt with a snug fit, offering comfort and breathability. Ideal for everyday wear, layering, or athletic activities, it provides flexibility and ease of movement.</p></div>
            <div className="productdisplay-right-size">
              <h1>Select Size </h1>
              <div className="productdisplay-right-sizes">
                <div>S</div>
                <div>M</div>
                <div>L</div>
                <div>XL</div>
                <div>XXL</div>
              </div> 
            </div>
            <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
            <p className='productdisplay-right-category'><span>Category :</span>Women, T-Shirt, Crop Top</p>
            <p className='productdisplay-right-category'><span>Tags :</span>Mordern,Latest</p>
      </div>
    </div>
  )
}

export default ProductDisplay