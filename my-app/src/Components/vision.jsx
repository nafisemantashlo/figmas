import React from "react";
import Icon from "../icon/icon";

function Vision() {
  return (
    <section>
      <div className="vision">
        <img src="/image/vision.png" alt="vision product" className="vision-image"/>
        <div className="vision-content">
          <Icon name="vision" />
          <h2>اولین نفری باشید که ویژن پرو می‌خرید</h2>
          <button type="button">خرید کنید</button>
        </div>
      </div>
    </section>
  );
}

export default Vision;