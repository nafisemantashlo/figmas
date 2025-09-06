import React from "react";
import { IoEllipseOutline } from "react-icons/io5";
import { LiaArrowLeftSolid } from "react-icons/lia";
function ProductsCart() {
    const products = [
        { id: 1, title:  "مک بوک ایر 13.6 اینچ M2 ظرفیت 8/256 گیگ مدل 2022", price: "۷۵/۰۰۰/۰۰۰", img: "/image/macbook.png" },
        { id: 2, title:"اپل واچ اولترا تیتانیومی با بند لوپ اورنج آلپاین", price: "۴۱/۲۰۰/۰۰۰", img: "/image/applewatch.png" },
        { id: 3, title: "آیپد پرو 11 اینچ M2 ظرفیت 128 گیگ", price: "۴۵/۰۰۰/۰۰۰", img: "/image/ipad.png"  },
        { id: 4, title: "ایرپاد مکس هدفون بلوتوث", price: "۲۷/۳۰۰/۰۰۰", img: "/image/hedphone.png" },];
    return (
        <div className="products-container">
            <LiaArrowLeftSolid className="arrow" />
            <h2>پرفروش‌ترین محصولات</h2>
            <div className="products-flex">
                {products.map((item) => (
                    <div className="product-card" key={item.id}>
                        <img src={item.img} alt={item.title} />
                        <p className="product-title">{item.title}</p>
                        <p className="priceclass">{item.price} تومان</p>
                        <button className="add-btn">+</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default ProductsCart;
