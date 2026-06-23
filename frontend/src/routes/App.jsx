import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
// import FetchItems from "../components/Fetchitems";
import { useSelector } from "react-redux";
// import LoadingSpinning from "../components/LoadingSpinning";
import Info from "../components/Info";

function App() {

  return (
    <>
      
        <Header />
        <Info />
        {/* <FetchItems />
        {fetchStatus.currentFetching ? <LoadingSpinning /> : <Outlet />} */}
        <Footer />
      
    </>
  );
}

export default App;
