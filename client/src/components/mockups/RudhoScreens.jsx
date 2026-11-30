import Photo from '../ui/Photo.jsx';
import PhoneMockup from './PhoneMockup.jsx';

function ScreenCard({ title, meta, children }) {
  return (
    <div className="scr">
      <div className="cap">
        <span>{title}</span>
        <span>{meta}</span>
      </div>
      {children}
    </div>
  );
}

const ORDER = [
  { img: 'tb5', name: 'Bamboo Toothbrush · Pack of 5', price: '₹329' },
  { img: 'comb', name: 'Neem Wood Shampoo Comb', price: '₹259' },
];

/** Product page, checkout and phone views recreated from the live Rudho store. */
export default function RudhoScreens() {
  return (
    <div className="screens">
      <ScreenCard title="Product page" meta="rudho.in/product/…">
        <div className="pdp">
          <Photo name="obhb" label="Oval Bamboo Hair Brush" />
          <div>
            <small>Bamboo · Hair care</small>
            <h5>Oval Bamboo Hair Brush</h5>
            <span className="pr">₹599</span>
            <div className="sw">
              <span>Single</span>
              <span>Pack of 2</span>
            </div>
            <small>Quick view · ♡ Wishlist</small>
            <div className="bt">
              <span>Add to Cart</span>
              <span>Buy Now</span>
            </div>
          </div>
        </div>
      </ScreenCard>
      <ScreenCard title="Checkout" meta="Cashfree">
        <div className="co">
          <h5>Your order</h5>
          {ORDER.map((o) => (
            <div className="li" key={o.img}>
              <Photo name={o.img} />
              <span>{o.name}</span>
              <b>{o.price}</b>
            </div>
          ))}
          <div className="gc">
            <span>Gift card</span>
            <b>Applied</b>
          </div>
          <div className="tot">
            <span>Total</span>
            <span>₹588</span>
          </div>
          <div className="pay">Pay with Cashfree</div>
          <small>UPI · Cards · Net banking</small>
        </div>
      </ScreenCard>
      <div className="scr-ph">
        <PhoneMockup />
      </div>
    </div>
  );
}

