let historyList = document.getElementById("history");

function bookRide() {
  let pickup = document.getElementById("pickup").value;
  let drop = document.getElementById("drop").value;
  let vehicle = document.getElementById("vehicle");
  let fare = vehicle.value;

  if (pickup === "" || drop === "") {
    alert("Enter locations!");
    return;
  }

  document.getElementById("fare").innerText = "Fare: ₹" + fare;
  document.getElementById("status").innerText = "Driver Assigned 🚗";

  let ride = pickup + " → " + drop + " (₹" + fare + ")";
  saveHistory(ride);
}

function emergency() {
  document.getElementById("status").innerText = "Emergency Ride Coming 🚨";
}

function delivery() {
  document.getElementById("status").innerText = "Delivery Booked 📦";
}

function paid() {
  alert("Payment Confirmed ✅");
}

function saveHistory(text) {
  let li = document.createElement("li");
  li.innerText = text;
  historyList.appendChild(li);
}