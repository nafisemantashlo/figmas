import Icon from "../icon/icon";
function RedCard() {
  return (
    <div className="red-card">
<div className="image-container">
  <img src="/image/redhed.png" alt="red" className="red-img" />
  
  <div className="overlay">
    <div className="icon-wrapper">
      <Icon name="redcard" className="icon" />
    </div>
    <h1>متفاوت گوش کن</h1>
    <button>خرید کنید</button>
  </div>
</div>

    </div>
  );
}
export default RedCard;
