// Array containing local folder paths to prevent network connection errors
const images = [
    'images/slide1.jpg',
    'images/slide2.jpg',
    'images/slide3.jpg'
];

let currentIndex = 0;
const sliderElement = document.getElementById('bg-slider');

function changeBackground() {
    if (!sliderElement) return; // Fail-safe fallback escape clause

    // Instantly swap current array slide element url
    sliderElement.style.backgroundImage = `url('${images[currentIndex]}')`;
    
    // Increment tracker pointer, loop back cleanly when array limits are met
    currentIndex = (currentIndex + 1) % images.length;
}

// Fire initial image change setup immediately upon initial execution
changeBackground();

// Standard 5 second automated cycle routine interval loop
setInterval(changeBackground, 5000);



// Set the date we're counting down to
var countDownDate = new Date("june 25, 2026 15:37:25").getTime();

// Update the count down every 1 second
var x = setInterval(function() {

  // Get todays date and time
  var now = new Date().getTime();

  // Find the distance between now an the count down date
  var distance = countDownDate - now;

  // Time calculations for days, hours, minutes and seconds
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Display the result in an element with id="demo"
  document.getElementById("demo").innerHTML = days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";

  // If the count down is finished, write some text
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("demo").innerHTML = "EXPIRED";
  }
}, 1000);