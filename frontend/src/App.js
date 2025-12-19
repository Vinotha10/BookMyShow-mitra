import React, { useState } from "react";
import "./App.css";

/* ===== MOVIE DATA ===== */
const moviesData = [
  {
    id: 1,
    title: "Avatar: The Way of Water",
    price: 250,
    poster:
      "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/avatar-the-way-of-water-et00323897-1670851156.jpg",
  },
  {
    id: 2,
    title: "Avatar 3: Fire and Ash",
    price: 300,
    poster:
      "https://i.pinimg.com/originals/2f/98/0c/2f980cdbf03a02f56f8b30f3bfa0b2f5.jpg",
  },
  {
    id: 3,
    title: "Avatar (2009) Re-Release",
    price: 200,
    poster:
      "https://m.media-amazon.com/images/I/81c9+9M9mBL._AC_SY679_.jpg",
  },
];

/* ===== MAIN APP ===== */
function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <div className="container">
      {!selectedMovie ? (
        <>
          <h1>🎬 Book My Show</h1>

          <div className="movie-grid">
            {moviesData.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => setSelectedMovie(movie)}
              >
                <img src={movie.poster} alt={movie.title} />
                <h3>{movie.title}</h3>
                <p>₹ {movie.price}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <SeatSelection
          movie={selectedMovie}
          goBack={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

/* ===== SEAT SELECTION ===== */
function SeatSelection({ movie, goBack }) {
  const seats = Array.from({ length: 30 }, (_, i) => i + 1);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  const totalPrice = selectedSeats.length * movie.price;

  const confirmBooking = () => {
    if (selectedSeats.length === 0) {
      alert("❌ Please select at least one seat");
      return;
    }

    alert(
      `🎉 Booking Confirmed!\n\nMovie: ${movie.title}\nSeats: ${selectedSeats.join(
        ", "
      )}\nTotal Price: ₹${totalPrice}`
    );

    setSelectedSeats([]);
    goBack();
  };

  return (
    <div>
      <button className="back-btn" onClick={goBack}>
        ⬅ Back
      </button>

      <h2>{movie.title}</h2>
      <h3>Select Seats</h3>

      <div className="seats">
        {seats.map((seat) => (
          <div
            key={seat}
            className={`seat ${
              selectedSeats.includes(seat) ? "selected" : ""
            }`}
            onClick={() => toggleSeat(seat)}
          >
            {seat}
          </div>
        ))}
      </div>

      <h3>Selected Seats: {selectedSeats.join(", ") || "None"}</h3>
      <h2>Total Price: ₹ {totalPrice}</h2>

      <button className="book-btn" onClick={confirmBooking}>
        Confirm Booking
      </button>
    </div>
  );
}

export default App;
