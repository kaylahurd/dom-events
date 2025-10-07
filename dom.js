function setBackground(color) {
  document.body.style.backgroundColor = color;

  if (color === "black") {
    document.body.style.color = "white";  // white text on black background
  } else {
    document.body.style.color = "black";  // black text on other backgrounds
  }
}

const fixedColors = {
  btnRed: "red",
  btnYellow: "yellow",
  btnGreen: "green",
  btnBlack: "black",
};

for (const id in fixedColors) {
  const btn = document.getElementById(id);
  btn.addEventListener("click", function () {
    setBackground(fixedColors[id]);
  });
}

// random button picks from the same 4 colors
const colors = ["red", "yellow", "green", "black"];
document.getElementById("btnRandom").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * colors.length);
  setBackground(colors[randomIndex]); // updates text color if black
});

const images = [
  { src: "images/pic1.jpg",  title: "Atlanta" },
  { src: "images/pic2.jpeg", title: "New York" },
  { src: "images/pic3.jpeg", title: "Boston" },
  { src: "images/pic4.jpeg", title: "Chicago" },
  { src: "images/pic5.jpeg", title: "Los Angeles" },
];

let index = 0; // start at first image
const photoEl = document.getElementById("photo");
const titleEl = document.getElementById("imgTitle");
const nextBtn = document.getElementById("nextBtn");

function showImage(i) {
  const item = images[i];
  photoEl.src = item.src;
  photoEl.alt = item.title;
  titleEl.textContent = item.title;
}

// show the first image on page load
showImage(index);

// move to next image, loop back at the end
nextBtn.addEventListener("click", function () {
  index = (index + 1) % images.length;
  showImage(index);
});
