import Icon from "../icon/icon";
function Boxses() {
  return (
    <div className="boxes-wrapper">
      <div className="purple-box">
        <Icon name={"apple"} />
        <Icon name={"iphonepromax"} />
        <h2>فروش ویژه به مدت محدود</h2>
        <button className="button1">خرید کنید</button>
        <div className="promax">
          <img src="/image/promax.png" alt="" />
        </div>
      </div>
      <div className="blue-box">
        <Icon name={'applevision'} />
        <h2>تجربه دنیای متفاوت</h2>
        <button className="button2">خرید کنید</button>
        <div className="visionpro">
          <img src="/image/visionpro.png" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Boxses;
