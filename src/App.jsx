import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { inventory } from './constants'


function App() {
  const [items, setItems] = useState(inventory);
  const [cartItems, setCartItems] = useState({});

  const onAddToCartHandler = (item) => {
    if (item.quantity === 0) {
      alert('Out of stock!');
      return;
    }

    const existItem = cartItems[item.name]

    if (!existItem) {
      setCartItems(prev => ({ ...prev, [item.name]: {
        quantity: 1,
        price: item.unitPrice,
      } }))
    } else {
      setCartItems(prev => ({ ...prev, [item.name]: {
        ...existItem,
        quantity: existItem.quantity + 1,
      } }));
    }

    const updatedItems = items.map(_item => {
      if (_item.name === item.name) {
        return {
          ..._item,
          quantity: _item.quantity - 1,
        }
      }
      return _item;
    })

    setItems(updatedItems);
  }

  return (
    <>
      <h1>Shopping</h1>
      <div className='menu'>
        {
          items.map(item => {
            return (
              <div key={item.name} className='menu-item'>
                <label>{item.name}</label>
                <p>Price: {item.unitPrice}$</p>
                <p>Quantity: {item.quantity}</p>
                <button disabled={item.quantity === 0} onClick={() => onAddToCartHandler(item)} >Add to cart</button>
              </div>
            )
          })
        }
      </div>
      <h1>My cart</h1>
      <div className='shopping-cart'>
        {
          !Object.keys(cartItems).length && <p>Empty!</p>
        }
        {
          Object.keys(cartItems).length > 0 && (
            Object.keys(cartItems).map(name => {
              const _quantity = cartItems[name].quantity;
              const _price = cartItems[name].price;
              return <div key={name} className='cart-item'>
                <div >{name} (x{_quantity})</div>
                <div>Total: {_quantity * _price} </div>
              </div>
            })
          )
        }
      </div>
    </>
  )
}

export default App
