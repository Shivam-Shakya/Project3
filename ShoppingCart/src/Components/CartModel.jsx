const CartModal = ({ cart, close, removeFromCart }) => {
  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>Cart Items ({cart.length})</h3>

        {cart.length === 0 && <p>No items in cart</p>}

        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div>
              <p>{item.title}</p>
              <p>₹ {item.price}</p>
              <button onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}

        <button className="close" onClick={close}>Close</button>
      </div>
    </div>
  );
};

export default CartModal;