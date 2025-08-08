import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const [productCount, setProductCount] = useState(product.rating.count);

  const dispatch = useDispatch();

  const addProduct = (product) => {
    dispatch(addCart(product));
    setProductCount(productCount - 1);
  };

  console.log(productCount);

  return (
    <div
      id={product.id}
      key={product.id}
      className="col-md-4 col-sm-6 col-xs-8 col-12 mb-4"
    >
      <div className="card text-center h-100" key={product.id}>
        <img
          className="card-img-top p-3"
          src={product.image}
          alt="Card"
          height={300}
        />
        <div className="card-body">
          <h5 className="card-title">{product.title.substring(0, 12)}...</h5>
          <p className="card-text">{product.description.substring(0, 90)}...</p>
        </div>
        <ul className="list-group list-group-flush">
          <li className="list-group-item lead">$ {product.price}</li>
          {/* <li className="list-group-item">Dapibus ac facilisis in</li>
                    <li className="list-group-item">Vestibulum at eros</li> */}
        </ul>

        <div className="card-body">
          <div class="dropdown">
            <select
              class="btn btn-dark m-1 dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <option>
                Select Size
              </option>
          
              <option>
                <button class="dropdown-item" type="button">
                  S
                </button>
              </option>
              <option>
                <button class="dropdown-item" type="button">
                  M
                </button>
              </option>
              <option>
                <button class="dropdown-item" type="button">
                  L
                </button>
              </option>
              </select>
            
          </div>

          {/* <div className="dropdown">
          <button
            className="btn btn-dark dropdown-toggle m-1"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Select Variant
          </button>
          <ul className="dropdown-menu">
            <option>
              
                S
             
            </li>
            <li>
              
                M
              
            </li>
            <li>
             
                L
              
            </li>
          </ul>
        </div> */}
          <button className="btn btn-dark m-1" disabled={!productCount}>
            <Link
              to={"/product/" + product.id}
              className="text-decoration-none text-white"
            >
              Buy Now
            </Link>
          </button>
          {productCount === 0 ? (
            <button className="btn btn-dark m-1" disabled>
              Out of Stock
            </button>
          ) : (
            <button
              className="btn btn-dark m-1"
              onClick={() => {
                toast.success("Added to cart");
                addProduct(product);
              }}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
