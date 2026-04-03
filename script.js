const flights = [
  { 
    id: 1, 
    origin: "Lagos", 
    destination: "London", 
    date: "2025-07-15", 
    time: "10:00 AM", 
    price: "$500"
  },

  { 
    id: 2, 
    origin: "Abuja", 
    destination: "Dubai", 
    date: "2025-07-15", 
    time: "12:30 PM", 
    price: "$400" 
  },

  { 
    id: 3, 
    origin: "Lagos", 
    destination: "Abuja", 
    date: "2025-07-15", 
    time: "4:30 PM", 
    price: "$450" 
  },

  { 
    id: 4, 
    origin: "Kano", 
    destination: "Istanbul", 
    date: "2025-07-15", 
    time: "9:00 AM", 
    price: "$500" 
  },

  { 
    id: 5, 
    origin: "Enugu", 
    destination: "New York", 
    date: "2025-07-15", 
    time: "11:00 AM", 
    price: "$550" 
  },

  { 
    id: 6, 
    origin: "Abuja", 
    destination: "Paris", 
    date: "2025-07-15", 
    time: "1:30 PM", 
    price: "$500" 
  },

  { 
    id: 7, 
    origin: "Lagos", 
    destination: "Accra", 
    date: "2025-07-15", 
    time: "3:00 PM", 
    price: "$350" 
  },

  { 
    id: 8, 
    origin: "Abuja", 
    destination: "Nairobi", 
    date: "2025-07-15", 
    time: "5:00 PM", 
    price: "$450" 
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const originInput = document.getElementById("origin").value.trim().toLowerCase();
      const destinationInput = document.getElementById("destination").value.trim().toLowerCase();
      const rawDate = document.getElementById("travelDate").value;
      const formattedDate = rawDate;

      const resultsDiv = document.getElementById("results");
      resultsDiv.innerHTML = "";

      const matchingFlights = flights.filter(flight =>
        flight.origin.toLowerCase() === originInput &&
        flight.destination.toLowerCase() === destinationInput &&
        flight.date === rawDate
      );

      matchingFlights.forEach(flight => {
        const card = document.createElement("div");
        card.className = "flight-card";
        card.innerHTML = `
          <h3>${flight.origin} → ${flight.destination}</h3>
          <p><strong>Date:</strong> ${flight.date}</p>
          <p><strong>Time:</strong> ${flight.time}</p>
          <p><strong>Price:</strong> ${flight.price}</p>
          <a href="booking.html" onclick="saveFlightDetails(${flight.id});">
            <button class="book-btn">Book Now</button>
          </a>
        `;
        resultsDiv.appendChild(card);
      });
    });
  }
  
  document.querySelectorAll(".destination-card .btn").forEach(button => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const origin = this.getAttribute("data-origin");
      const destination = this.getAttribute("data-destination");
      document.getElementById("origin").value = origin;
      document.getElementById("destination").value = destination;
      document.getElementById("bookingForm").scrollIntoView({ behavior: "smooth" });
    });
  });

  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  addToCartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      const origin = button.getAttribute("data-origin");
      const destination = button.getAttribute("data-destination");
      const priceStr = button.getAttribute("data-price");
      const price = Number(priceStr.replace(/[^0-9.-]+/g, ""));

      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      // It prevents duplicate early cart entry
      const alreadyInCart = cart.some(item => item.origin === origin && item.destination === destination);
      if (alreadyInCart) {
        alert("This flight is already in your cart.");
        return;
      }

      // It Add with today's date only if no booking in progress
      cart.push({
        origin,
        destination,
        date: new Date().toISOString().split("T")[0],
        seat: "Not selected",
        price: Number(price) 
      });


      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${origin} → ${destination} added to cart!`);
    });
  });
});

// It saves selected flight info
function saveFlightDetails(id) {
  const flight = flights.find(f => f.id === id);
  if (flight) {
    localStorage.setItem("flightOrigin", flight.origin);
    localStorage.setItem("flightDestination", flight.destination);
    localStorage.setItem("flightDate", flight.date);
    localStorage.setItem("flightTime", flight.time);

// It stores numeric price (no currency symbol)
    const numericPrice = Number(String(flight.price).replace(/[^0-9.-]+/g, ""));
    localStorage.setItem("flightPrice", String(numericPrice));
    console.log("\u2705 Flight saved to localStorage:", flight, "price(numeric):", numericPrice);
  } else {
    console.log("\f071 Flight not found for ID:", id);
  }
}

// Booking form logic
function handleBooking(event) {
  event.preventDefault();

  const origin = document.getElementById("origin").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const date = document.getElementById("travelDate").value;
  const adults = parseInt(document.getElementById("adults").value);
  const children = parseInt(document.getElementById("children").value);
  const infants = parseInt(document.getElementById("infants").value);

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingIndex = cart.findIndex(item => item.origin === origin && item.destination === destination);

  let flightPrice = 0;

  if (existingIndex !== -1) {
    flightPrice = cart[existingIndex].price;
  } else {
    
    const matchingFlight = flights.find(flight =>
      flight.origin.toLowerCase() === origin.toLowerCase() &&
      flight.destination.toLowerCase() === destination.toLowerCase() &&
      flight.date === date
    );
    if (matchingFlight) {
      flightPrice = Number(matchingFlight.price.replace(/[^0-9.-]+/g, ""));
    }
  }

  const totalPrice = (adults * flightPrice) + (children * (flightPrice / 2)) + (infants * (flightPrice / 5));

  const bookingData = {
    origin,
    destination,
    date,
    adults,
    children,
    infants,
    unitPrice: flightPrice,
    totalPrice
  };

  if (existingIndex !== -1) {
  // It Update cart but keep original price 
    cart[existingIndex] = { ...cart[existingIndex], ...bookingData, price: cart[existingIndex].price };
  } else {
    cart.push({ ...bookingData, price: flightPrice });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "booking.html";
}


// Page protection
const protectedPages = ["booking.html", "ticket.html"];
const currentPage = window.location.pathname.split("/").pop();
if (protectedPages.includes(currentPage)) {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    localStorage.setItem("redirectAfterLogin", currentPage);
    alert("\f701 Please log in to continue.");
    window.location.href = "signin.html";
  }
}

// Slider
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active-dot");
  });
  slides[index].classList.add("active");
  dots[index].classList.add("active-dot");
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
setInterval(nextSlide, 4000);

// Hamburger
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const logoutBtn = document.querySelector(".logout-btn");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.classList.toggle("open");

  if (navLinks.classList.contains("active")) {
    // It move logout button into navLinks temporarily
    navLinks.appendChild(logoutBtn);
    logoutBtn.style.display = "block";
  } else {
    // It move it back outside if menu is closed
    document.querySelector(".nav-right").appendChild(logoutBtn);
    logoutBtn.style.display = "none";
  }
});


// About & Footer animations
const sections = document.querySelectorAll('.about-section, .contact-section');
const options = { threshold: 0.2 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.animationPlayState = "running";
      observer.unobserve(entry.target);
    }
  });
}, options);
sections.forEach(section => {
  section.style.animationPlayState = "paused";
  observer.observe(section);
});
