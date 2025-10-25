const slides = document.getElementsByClassName("called-item"); // not need to convert it to array to get length beacaue its acts like array (html collection)
/*const slides2 = document.querySelectorAll(".called-item");*/ // not need to convert it to array to get length beacaue its acts like array (nodelist)
const btns = document.querySelectorAll("button"); // (nodelist)
let slidesPosition = 0;
const totaSlides = slides.length;
btns.forEach((btn) => btn.addEventListener("click", () => moveSlides(btn)));
Array.from(slides).forEach((slide) => hideAllSlides(slide));
//
activeSlide(slides, 0); // i always want first slider to be active
function moveSlides(item) {
  if (item.id === "carousel-button-prev") {
    if (slidesPosition === 0) {
      slidesPosition = totaSlides - 1;
    } else {
      slidesPosition--;
    }
  } else {
    if (slidesPosition === totaSlides - 1) {
      slidesPosition = 0;
    } else {
      slidesPosition++;
    }
  }
  Array.from(slides).forEach((slide) => hideAllSlides(slide));
  // Array.from(slides).forEach(hideAllSlides);
  activeSlide(slides, slidesPosition);
}

function hideAllSlides(item) {
  item.classList.remove("carousel-item-visiable");
  item.classList.add("carousel-item-hidden");
}
function activeSlide(slides, position) {
  slides[position].classList.add("carousel-item-visiable");
  slides[position].classList.remove("carousel-item-hidden");
}

// remove transition when reload page
document.body.classList.add("no-transition");
window.addEventListener("load", () => {
  document.body.classList.remove("no-transition");
});

// example
/* const names = ["Karl", "John", "Steve"];
const people = [
  { name: "Karl", location: "UK" },
  { name: "Steve", location: "US" },
];

// looping over names using both for & for of
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

for (let name of names) {
  console.log(name);
}

// looping through an array of objects using both for and for of
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  //console.log(people[i]["name"]);
  //console.log(people[i].name);
}

for (let name of people) {
  console.log(name);
  //console.log(name["name"]);
  //console.log(name.name);
} */
