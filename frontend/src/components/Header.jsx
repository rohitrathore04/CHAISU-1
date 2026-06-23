// import { BsFillPersonFill } from "react-icons/bs";
// import { FaHeartPulse } from "react-icons/fa6";
// import { IoBagHandle } from "react-icons/io5";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bag = useSelector(store => store.bag);

  return (
  <><div className="chai">
      <img src="../public/images/chai.png" alt="" /><img src="../public/images/skin.jpg" className="skin" alt="" />
      </div>
    <header>
      
      <div className="logo_container">
        <Link to="/">
          <img
            className="logo_img"
            src="../images/chaisuttabar.jpg"
            alt="chai sutta bar logo"
          />
        </Link>
      </div>
      <nav className="nav_bar">
  <a href="#">Home</a>
  <a href="#">Menu</a>
  <a href="#">Facility</a>
  <a href="#">Reviews</a>
</nav>



      {<div className="contact">
        <a href="#">Contact us</a></div>/* <div className="search_bar">
        <span className="material-symbols-outlined search_icon">search</span>
        <input
          className="search_input"
          placeholder="Search for products, brands and more"
        />
      </div> */}
      {/* <div className="action_bar">
        <div className="action_container">
          <BsFillPersonFill />
          <span className="action_name">Profile</span>
        </div>

        <div className="action_container">
          <FaHeartPulse />
          <span className="action_name">Wishlist</span>
        </div>
        <Link className="action_container" to="/bag">
          <IoBagHandle />
          <span className="action_name">Bag</span>
          <span className="bag-item-count">{bag.length}</span>
        </Link>
      </div> */}
    </header>
    </>
  );
};

export default Header;
