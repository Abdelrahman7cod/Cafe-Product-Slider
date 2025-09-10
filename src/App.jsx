import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./App.css";

function App() {
  const [showHot, setShowHot] = useState(false);
  const [showCold, setShowCold] = useState(false);

  const hotDrinks = [
    {
      name: "Latte",
      img: "https://media.istockphoto.com/id/479883774/photo/coffee-cup-and-saucer-on-the-hemp-sack-background.jpg?s=612x612&w=0&k=20&c=FVhojbff0ADgfflaUdc3heFTHrprDwjKsOZLZkSSdrE=",
      price: "70",
      desc: "Latte with steamed milk",
    },
    {
      name: "Cappuccino",
      img: "https://cdn.pixabay.com/photo/2024/04/01/09/29/coffee-8668442_1280.jpg",
      price: "65",
      desc: "Foamy cappuccino",
    },

    {
      name: "Latte",
      img: "https://media.istockphoto.com/id/479883774/photo/coffee-cup-and-saucer-on-the-hemp-sack-background.jpg?s=612x612&w=0&k=20&c=FVhojbff0ADgfflaUdc3heFTHrprDwjKsOZLZkSSdrE=",
      price: "70",
      desc: "Latte with steamed milk",
    },
    {
      name: "Cappuccino",
      img: "https://cdn.pixabay.com/photo/2024/04/01/09/29/coffee-8668442_1280.jpg",
      price: "65",
      desc: "Foamy cappuccino",
    },

    {
      name: "Latte",
      img: "https://media.istockphoto.com/id/479883774/photo/coffee-cup-and-saucer-on-the-hemp-sack-background.jpg?s=612x612&w=0&k=20&c=FVhojbff0ADgfflaUdc3heFTHrprDwjKsOZLZkSSdrE=",
      price: "70",
      desc: "Latte with steamed milk",
    },
    {
      name: "Cappuccino",
      img: "https://cdn.pixabay.com/photo/2024/04/01/09/29/coffee-8668442_1280.jpg",
      price: "65",
      desc: "Foamy cappuccino",
    },
  ];

  const coldDrinks = [
    {
      name: "Iced Coffee",
      img: "https://media.istockphoto.com/id/186835599/photo/ice-coffee.jpg?s=612x612&w=0&k=20&c=QwPXsSBlGaxXcqd81s6WqfKngVfsuEhxJRY1m6KtrkE=",
      price: "50",
      desc: "Refreshing iced coffee",
    },
    {
      name: "Mango Juice",
      img: "https://media.istockphoto.com/id/1399956915/photo/fresh-yellow-mango-smoothie-in-a-glass-with-straw-fresh-fruits-and-mint-summer-tropical-drink.jpg?s=612x612&w=0&k=20&c=3bF5yi1EMfVEew7KXsldLx87DKH2FSuopa7U8G-o7uM=",
      price: "45",
      desc: "Fresh mango juice",
    },

    {
      name: "Iced Coffee",
      img: "https://media.istockphoto.com/id/186835599/photo/ice-coffee.jpg?s=612x612&w=0&k=20&c=QwPXsSBlGaxXcqd81s6WqfKngVfsuEhxJRY1m6KtrkE=",
      price: "50",
      desc: "Refreshing iced coffee",
    },
    {
      name: "Mango Juice",
      img: "https://media.istockphoto.com/id/1399956915/photo/fresh-yellow-mango-smoothie-in-a-glass-with-straw-fresh-fruits-and-mint-summer-tropical-drink.jpg?s=612x612&w=0&k=20&c=3bF5yi1EMfVEew7KXsldLx87DKH2FSuopa7U8G-o7uM=",
      price: "45",
      desc: "Fresh mango juice",
    },

    {
      name: "Iced Coffee",
      img: "https://media.istockphoto.com/id/186835599/photo/ice-coffee.jpg?s=612x612&w=0&k=20&c=QwPXsSBlGaxXcqd81s6WqfKngVfsuEhxJRY1m6KtrkE=",
      price: "50",
      desc: "Refreshing iced coffee",
    },
    {
      name: "Mango Juice",
      img: "https://media.istockphoto.com/id/1399956915/photo/fresh-yellow-mango-smoothie-in-a-glass-with-straw-fresh-fruits-and-mint-summer-tropical-drink.jpg?s=612x612&w=0&k=20&c=3bF5yi1EMfVEew7KXsldLx87DKH2FSuopa7U8G-o7uM=",
      price: "45",
      desc: "Fresh mango juice",
    },
  ];

  return (
    <div className="app-container">
      <h1 className="cafe-title">Drink Menu </h1>

      <div className="type-buttons">
        <button onClick={() => setShowHot(!showHot)}>Hot Drinks</button>
        <button onClick={() => setShowCold(!showCold)}>Cold Drinks</button>
      </div>

      {showHot && (
        <div className="section">
          <h2> Hot Drinks</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={2}
            spaceBetween={20}
            navigation
            pagination={{ clickable: true }}
            className="drinkSwiper"
          >
            {hotDrinks.map((drink, idx) => (
              <SwiperSlide key={idx}>
                <div className="drink-card">
                  <img src={drink.img} alt={drink.name} />
                  <h3>{drink.name}</h3>
                  <p>{drink.desc}</p>
                  <p>{drink.price} EGP</p>
                  <div className="btn-group">
                    <button>Details</button>
                    <button>Buy</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {showCold && (
        <div className="section">
          <h2> Cold Drinks</h2>
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={2}
            spaceBetween={20}
            navigation
            pagination={{ clickable: true }}
            className="drinkSwiper"
          >
            {coldDrinks.map((drink, idx) => (
              <SwiperSlide key={idx}>
                <div className="drink-card">
                  <img src={drink.img} alt={drink.name} />
                  <h3>{drink.name}</h3>
                  <p>{drink.desc}</p>
                  <p>{drink.price} EGP</p>
                  <div className="btn-group">
                    <button>Details</button>
                    <button>Buy</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}

export default App;
