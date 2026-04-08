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

// Mobile hamburger menu toggle
function initHamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function() {
      navLinks.classList.toggle("active");
    });

    // Close menu when a link is clicked
    const navItems = navLinks.querySelectorAll("a");
    navItems.forEach(item => {
      item.addEventListener("click", function() {
        navLinks.classList.remove("active");
      });
    });
  }
}

window.onload = function() {
  checkRestaurantStatus();
  initHamburgerMenu();
};