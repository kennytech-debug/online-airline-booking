
const flights = [
    {
      id: 1,
      origin: "Lagos",
      destination: "Abuja",
      date: "2025-07-15",
      time: "10:00 AM",
      price: "₦50,000"
    },
    {
      id: 2,
      origin: "Lagos",
      destination: "Kano",
      date: "2025-07-15",
      time: "2:00 PM",
      price: "₦80,000"
    },
    {
      id: 3,
      origin: "Abuja",
      destination: "Lagos",
      date: "2025-07-15",
      time: "4:30 PM",
      price: "₦70,000"
    }
  ];
  
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("searchForm").addEventListener("submit", function (e) {
      e.preventDefault();
  
      const originInput = document.getElementById("origin").value.trim().toLowerCase();
      const destinationInput = document.getElementById("destination").value.trim().toLowerCase();
      const rawDate = document.getElementById("travelDate").value;
      const formattedDate = new Date(rawDate).toISOString().split("T")[0];
  
      console.log("Searching for:", originInput, destinationInput, formattedDate);
  
      const resultsDiv = document.getElementById("results");
      resultsDiv.innerHTML = "";
  
      const matchingFlights = flights.filter(flight => {
        return (
          flight.origin.toLowerCase() === originInput &&
          flight.destination.toLowerCase() === destinationInput &&
          flight.date === formattedDate
        );
      });
  
      console.log("Matches:", matchingFlights);
  
      if (matchingFlights.length === 0) {
        resultsDiv.innerHTML = "<p>No flights found. Please check your input.</p>";
        return;
      }
  
      matchingFlights.forEach(flight => {
        const card = document.createElement("div");
        card.className = "flight-card";
        card.innerHTML = `
          <h3>${flight.origin} → ${flight.destination}</h3>
          <p><strong>Date:</strong> ${flight.date}</p>
          <p><strong>Time:</strong> ${flight.time}</p>
          <p><strong>Price:</strong> ${flight.price}</p>
          <a href="booking.html" onclick="saveFlightDetails(${flight.id})"> 
          <button class="book-btn">Book Now</button>
          </a>
        `;
        resultsDiv.appendChild(card);
      });
      function saveFlightDetails(id) {
        const flight = flights.find(f => f.id === id);
        if (flight) {
          localStorage.setItem("flightOrigin", flight.origin);
          localStorage.setItem("flightDestination", flight.destination);
          localStorage.setItem("flightDate", flight.date);
          localStorage.setItem("flightTime", flight.time);
          localStorage.setItem("flightPrice", flight.price);
        }
      }
    });
  });
  
  function bookFlight(id) {
    alert("Proceeding to book flight ID: " + id);
  }
  // Block access to seat booking or ticket pages if not logged in
   const protectedPages = ["booking.html", "ticket.html"];
   const currentPage = window.location.pathname.split("/").pop();
 
   if (protectedPages.includes(currentPage)) {
     if (localStorage.getItem("isLoggedIn") !== "true") {
       localStorage.setItem("redirectAfterLogin", currentPage);
       alert("⚠️ Please log in to continue.");
       window.location.href = "signin.html";
     }
   }

  //  Document.addEventListener("DOMContentLoaded", function () {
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
  // });


   function handleBooking(e) {
     e.preventDefault();
 
     const origin = document.getElementById("origin").value;
     const destination = document.getElementById("destination").value;
     const travelDate = document.getElementById("travelDate").value;
     const adults = document.getElementById("adults").value;
     const children = document.getElementById("children").value;
     const infants = document.getElementById("infants").value;
 
     const price = (adults * 50000) + (children * 25000) + (infants * 10000);
     localStorage.setItem("flightFrom", origin);
     localStorage.setItem("flightTo", destination);
     localStorage.setItem("flightDate", travelDate);
     localStorage.setItem("flightPrice", price);
     localStorage.setItem("flightTime", "10:00 AM");
 
     const isLoggedIn = localStorage.getItem("isLoggedIn");
 
     if (isLoggedIn === "true") {
       window.location.href = "payment.html";
     } else {
       localStorage.setItem("redirectAfterLogin", "payment.html");
       alert("⚠️ Please log in to continue to payment.");
       window.location.href = "signin.html";
     }
   }

  document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".destination-card .btn").forEach(button => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const origin = this.getAttribute("data-origin");
      const destination = this.getAttribute("data-destination");

      document.getElementById("origin").value = origin;
      document.getElementById("destination").value = destination;

      document.getElementById("bookingForm").scrollIntoView({
        behavior: "smooth"
      });
    });
  });
});
