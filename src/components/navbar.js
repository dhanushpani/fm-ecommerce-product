import React, { useEffect, useRef } from "react";

const NavBar = ({ cartShow, setCartShow, cart, setCart }) => {
  // const [links, setLinks] = useState(null);
  const cartRef = useRef(null);
  const links = ["Collections", "Men", "Women", "About", "Contact"];

  // Close cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setCartShow(false);
      }
    };

    if (cartShow) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [cartShow, setCartShow]);

  return (
    <div className="max-w-[100%] md:w-[80%] flex md:mx-[10%] h-[8vh] md:max-h-[10vh] border-b-[1px]">
      <div className="flex justify-between w-[100%]">
        <div className="flex md:gap-12 gap-2 items-center relative">
          <img
            src="/images/icon-menu.svg"
            alt="menu"
            className="md:hidden cursor-pointer md:w-[30vh] px-2"
          />
          <img src="/images/logo.svg" alt="logo" className="py-4 " />
          <div className="hidden md:flex visible gap-6 cursor-pointer">
            {links.map((item, index) => (
              <div className=" text-lg text-blue-500  hover:border-b-2 hover:border-orange ">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-4 justify-end py-4">
          <img
            src="/images/icon-cart.svg"
            alt="avatar"
            className="object-contain w-[15%] cursor-pointer"
            onClick={() => setCartShow(true)}
          />
          <img
            src="/images/image-avatar.png"
            alt="avatar"
            className="w-[20%] md:w-[20%] object-contain hover:border-2 hover:rounded-full hover:border-orange cursor-pointer"
          />
        </div>
        {cartShow && (
          <div
            ref={cartRef}
            className="absolute lg:w-[400px] w-[90%] md:left-[5%] h-[250px] top-[15vh] shadow-lg rounded-lg z-10 bg-white lg:right-[0px] lg:left-[65%] lg:top-[10vh] left-[5%]"
          >
            <p className="text-sm font-medium px-2 py-6 border-b">Cart</p>
            {cart <= 0 ? (
              <div className="flex justify-center items-center h-[180px] text-sm font-bold text-gray-500">
                Your Cart is Empty
              </div>
            ) : (
              <div>
                {" "}
                <div className="flex px-2 py-4 gap-5 items-center">
                  <img
                    src="/images/image-product-1-thumbnail.jpg"
                    alt="thumbnail"
                    className="w-[60px] rounded-lg"
                  />
                  <div>
                    <p className="text-lg text-blue-500 font-medium">
                      Fall limited Edition Sneakers
                    </p>
                    <p className="text-lg text-blue-500 font-medium">
                      $125 * {cart}{" "}
                      <span className="font-bold text-black">
                        ${125 * cart}
                      </span>
                    </p>
                  </div>
                  <img
                    src="/images/icon-delete.svg"
                    alt="thumbnail"
                    className="object-contain cursor-pointer"
                    onClick={() => setCart(0)}
                  />
                </div>
                <div className="absolute bottom-3 text-lg font-bold text-center w-[80%] left-[10%] bg-orange py-2 rounded-md cursor-pointer">
                  Chekout
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
