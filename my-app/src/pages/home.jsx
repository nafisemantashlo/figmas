import Footer from "../Components/footer";
import Header from "../Components/header";
import Off from "../Components/off";
import IphoneIcons from "../Components/iphoneIcons";
import Vision from "../Components/vision";
import RedCard from "../Components/redCard";
import TimeBox from "../Components/timeBox";
import ProductsCart from "../Components/producrsCart";
import Boxses from "../Components/boxses";
import WatchCart from "../Components/watchCart";
function Home(){
    return(
        <>
         <Off/>
        <Header/>
        <IphoneIcons/>
        <Vision/>
        <TimeBox/>
         <ProductsCart/> 
         <Boxses/>
         <WatchCart/>
           <RedCard/>
         <Footer/> 
        </>
    )
}
export default Home;