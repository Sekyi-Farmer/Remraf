function checkRestaurantStatus() {
  let hour = new Date().getHours();
  let statusText = document.getElementById("status");

  if (statusText) {
    if (hour >= 7 && hour < 22) {
      statusText.innerHTML = "We are open now!";
      statusText.style.color = "lightgreen";
    } else {
      statusText.innerHTML = "Sorry, we are closed now.";
      statusText.style.color = "red";
    }
  }
}

function selectFood(foodName) {
  alert("You selected " + foodName);
}
function showContactMessage(message) {
  alert(message);
}

window.onload = function() {
  checkRestaurantStatus();
};