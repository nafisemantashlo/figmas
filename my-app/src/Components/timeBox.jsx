import Icon from "../icon/icon";
import { IoEllipseOutline } from "react-icons/io5";
function TimeBox() {
    return (
        <>
            <div className="countdown-container">
                <h2 className="tabligh">پیشنهاد شگفت‌انگیز</h2>
                <div className="linee"> <Icon name={'line'} /></div>
                <div className="line">
                    <Icon name={'timer'} />
                </div>
                <div className="timer">
                    <div className="box-red">
                        <span>۱</span>
                    </div>
                    <p className="day">روز</p>

                    <div className="box">
                        <span>۲۴</span>
                    </div>
                    <p>ساعت</p>
                    <div className="box">
                        <span>۱۵</span>
                    </div>
                    <p>دقیقه</p>
                    <div className="box">
                        <span>۱۰</span>
                    </div>
                    <p>ثانیه</p>
                </div>
                <img src="/image/iphone.png" alt="" />
                <div className="iphon-gig">
                    <h1>خرید آیفون ۱۴ پرومکس ۲۶۵ گیگ</h1>
                </div>
                <h3 className="price-off">قیمت : ۶۰/۵۰۰/۰۰۰</h3>
                <h4 className="price">قیمت : ۶۲/۰۰۰/۰۰۰</h4>
                <div className="circle-container">
                    <div className="circle silver"></div>
                    <div className="circle white"></div>
                    <div className="circle purple"></div>

                </div>


                <div className="iphone-button">
                    <Icon name={'iphonebutton'} />
                    <button>خرید کنید</button>
                </div>
                <p className="garanty">با گارانتی الماس پایتخت همانند گارانتی اپل</p>




            </div>
        </>
    )
}
export default TimeBox;