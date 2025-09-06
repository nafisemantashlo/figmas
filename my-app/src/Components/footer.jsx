import React from "react";
import Footertop from "./footertop";
import Footercalumn from "./footercolumn";
import Icon from "../icon/icon";

const Footer = () => {
    return (
        <footer className="footer">
            {/* آیکون‌ها و ستون‌ها */}
            <div className="footer-top-columns">
                <Footertop />       {/* ردیف آیکون‌ها */}
                <Footercalumn />    {/* ستون‌ها */}
            </div>

            {/* بخش خبرنامه */}
            <div className="newsletter">
                <p className="newsletter-title">عضویت در خبرنامه</p>
                <div className="newsletter-form">
                    <div className="social-icons">
                        <Icon name={'icons'} />
                        {/* می‌توانید آیکون‌های شبکه‌های اجتماعی اضافه کنید */}
                    </div>
                                        <button className="button">عضویت</button>

                    <input type="email" placeholder="ایمیل خود را وارد کنید" />
                </div>
            </div>

            {/* کپی‌رایت */}
            <div className="copyright">
                تمامی حقوق برای <span style={{ color: "#FF510C" }}>وبسایت اپل استور</span> محفوظ است
            </div>
        </footer>
    );
};

export default Footer;