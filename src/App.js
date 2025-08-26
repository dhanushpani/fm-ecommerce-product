import { useState } from "react";
import "./App.css";
import LeftSide from "./components/left";
import NavBar from "./components/navbar";
import RightSide from "./components/right";

function App() {
  const [image, setImage] = useState("/images/image-product-1.jpg");
  const [cartShow, setCardShow] = useState(false);
  const [selected, setSelected] = useState(
    "/images/image-product-1-thumbnail.jpg"
  );
  const [open, setOpen] = useState(false);
  const [cart, setCart] = useState(0);
  const [addtoCart, setAddtoCart] = useState(false);

  const IMAGES = [
    "/images/image-product-1-thumbnail.jpg",
    "/images/image-product-2-thumbnail.jpg",
    "/images/image-product-3-thumbnail.jpg",
    "/images/image-product-4-thumbnail.jpg",
  ];

  const handleSelectImage = (item) => {
    setSelected(item);
    setImage(item.replace("-thumbnail", ""));
  };

  const handleNext = () => {
    const match = image.match(/\d+/);
    const number = match ? parseInt(match[0], 10) : null;
    if (number === 4) {
      setImage(image.replace("4", "1"));
      setSelected(selected.replace("4", "1"));
    } else {
      setImage(image.replace(number, number + 1));
      setSelected(selected.replace(number, number + 1));
    }
  };

  const handlePrev = () => {
    const match = image.match(/\d+/);
    const number = match ? parseInt(match[0], 10) : null;
    if (number === 1) {
      setImage(image.replace("1", "4"));
      setSelected(selected.replace("1", "4"));
    } else {
      setImage(image.replace(number, number - 1));
      setSelected(selected.replace(number, number - 1));
    }
  };

  return (
    <div className="lg:h-screen w-[100%] flex flex-col font-custom overflow-hidden">
      <NavBar
        cartShow={cartShow}
        setCartShow={setCardShow}
        cart={cart}
        setCart={setCart}
      />
      <div className="lg:flex flex-row justify-start items-center w-[100%] lg:px-[10%] lg:gap-[5%]">
        <LeftSide
          image={image}
          IMAGES={IMAGES}
          selected={selected}
          handleSelectImage={handleSelectImage}
          open={open}
          handleOpen={() => setOpen(!open)}
        />
        <div className="lg:w-[50%]">
          <RightSide
            cart={cart}
            setCart={setCart}
            addtoCart={addtoCart}
            setAddtoCart={setAddtoCart}
          />
        </div>
      </div>

      {open && (
        <div className="hidden lg:block absolute min-h-[100vh] bg-opacity-80 bg-black w-[100%]">
          <div className="relative">
            <div className="px-[15%] mt-[4vh] relative">
              <div className="flex flex-col items-center justify-center relative">
                <img
                  src="/images/icon-close.svg"
                  alt="close"
                  className="ml-[50%] py-[2%] cursor-pointer"
                  onClick={() => setOpen(false)}
                />
                <div className="w-[45%] relative">
                  <img
                    src={image}
                    alt="product1"
                    className="rounded-3xl h-[15%] "
                  />
                  <img
                    src="/images/icon-next.svg"
                    alt="next"
                    className="absolute right-[-10%] top-[50%] translate-x-[-50%] w-[10%] bg-white p-4 rounded-full cursor-pointer"
                    onClick={() => handleNext()}
                  />
                  <img
                    src="/images/icon-previous.svg"
                    alt="next"
                    className="absolute left-[-0%] top-[50%] translate-x-[-50%] w-[10%] bg-white p-4 rounded-full cursor-pointer"
                    onClick={() => handlePrev()}
                  />
                </div>
                <div className="flex justify-center gap-[5%] mt-10">
                  {IMAGES.map((item, index) => (
                    <img
                      src={item}
                      alt={item}
                      className={
                        selected === item
                          ? "rounded-md w-[13%] cursor-pointer border-2 border-orange"
                          : "rounded-md w-[13%] cursor-pointer opacity-35"
                      }
                      onClick={() => handleSelectImage(item)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
