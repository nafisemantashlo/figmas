import { RiArrowLeftFill } from "react-icons/ri";
function WatchCart() {
  const products = [
    { id: 1, title: "اپل واچ اولترا تیتانیومی  با بند اوشن میدنایت ", price: "۲۱/۰۰۰/۰۰۰ تومان", img: "/image/ocaion.png" },
    { id: 2, title: "اپل واچ سری 8 آلومینیوم میدنایت با بند اسپرت سیلیکون میدنایت", price: "۱۵,۵۰۰,۰۰۰ تومان", img: "/image/8.png" },
    { id: 3, title: " اپل واچ اولترا تیتانیومی  با بند لوپ اورنج الپاین", price: "۲۷,۰۰۰,۰۰۰ تومان", img: "/image/orenge.png" }
  ];
  return (
    <div className="container">
      <div className="products-row">
        <div className="special-card-wrapper">
          <h2 className="special-title"> انواع اپل واچ</h2>
          <div className="product-card special-card">
            <div className="image-wrapper">
              <img src="/image/nike.png" alt="nike" className="product-img" />
            </div>
          </div>
          <button className="see-btn">مشاهده کنید</button>
          <RiArrowLeftFill className="arrowlefted" />
        </div>
        {products.map((item) => (
          <div className="product-card">
            <img src={item.img} alt={item.title} className="product-img" />
            <p className="product-name">{item.title}</p>
            <div className="price-boxes">
              {item.price}
            </div>
            <button className="add-btn">+</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WatchCart;
