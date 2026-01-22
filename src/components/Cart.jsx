import styles from './Cart.module.css';
import { useCart } from '../cart/CartContext';

export default function Cart() {
  const { cartItems, incQty, decQty, removeItem, clearItmes, totalPrice } = useCart();
  console.log(cartItems);
  return (
    <div className='conatiner'>
      <h2>Cart Page</h2>
      {
        cartItems.lnegth === 0 ?
          <p>장바구니에 상품이 없습니다.</p>
          :
          <div className={styles.cartListWrapper}>
            <button className={styles.cartReset} onClick={() => {
              if (confirm('정말 모두 비울까요?')) clearItmes()
            }}>전체 비우기</button>
            <ul className={styles.cartList}>
              {
                cartItems.map(item =>
                  <li key={item.id}>
                    <img src={item.thumbnail} alt="" />
                    <div>
                      {item.title}
                      {item.price}
                    </div>
                    <div>
                      {item.qty}
                    </div>
                    <div>
                      <button onClick={() => incQty(item.id)}>+</button>
                      <button onClick={() => decQty(item.id)}>-</button>
                    </div>
                    <button onClick={() => {
                      if (confirm('삭제하겠습니까?')) removeItem(item.id)
                    }}>삭제</button>
                  </li>)
              }
            </ul>
            <div className={styles.cartinfo}>
              <h3>합계</h3>
              <h4>{totalPrice}</h4>
              <button>주문하기</button>
            </div>
          </div>

      }
    </div>
  )
}