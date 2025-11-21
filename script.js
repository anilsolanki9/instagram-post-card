let image = document.querySelector('.image-box img');
let notLiked = document.querySelector('.heart');
let liked = document.querySelector('.filled-heart');
let likeCount = document.querySelector('.like-count');
let animationHeart = document.querySelector('.animation-heart');
let counter = 0;
let isLiked = false;

notLiked.addEventListener('click', function () {
  if (!isLiked) {
    notLiked.style.display = 'none';
    liked.style.display = 'initial';
    isLiked = true;
    counter++;
    likeCount.textContent = `${counter}`;
  }
});

liked.addEventListener('click', function () {
  if (likeCount) {
    liked.style.display = 'none';
    notLiked.style.display = 'initial';
    isLiked = false;
    counter--;
    likeCount.textContent = `${counter}`;
  }
});

image.addEventListener('dblclick', function () {
  if (!isLiked) {
    notLiked.click();
  }
  animationHeart.style.display = 'initial';
  animationHeart.classList.add('insta-heart-animation');
  setTimeout(function () {
    animationHeart.style.display = 'none';
  }, 890);
  setTimeout(function () {
    animationHeart.classList.remove('insta-heart-animation');
  }, 900);
});

// script

const heartGradients = [
  { angle: 45, colors: ['#f58529', '#dd2a7b', '#8134af'] }, // orange → pink → purple
  { angle: 120, colors: ['#feda75', '#fa7e1e', '#d62976'] }, // yellow → orange → magenta
  { angle: 10, colors: ['#ff5f6d', '#ffc371', '#ff9a9e'] }, // coral → peach → soft pink
  { angle: 200, colors: ['#833ab4', '#fd1d1d', '#fcb045'] }, // purple → red → gold
  { angle: 280, colors: ['#4facfe', '#00f2fe', '#a18cd1'] }, // sky blue → aqua → lilac
  { angle: 330, colors: ['#ff6a88', '#ff99ac', '#7f00ff'] }, // pink → light pink → violet
  { angle: 75, colors: ['#f7797d', '#FBD786', '#C6FFDD'] }, // rose → cream → mint
  { angle: 160, colors: ['#ff7e5f', '#feb47b', '#ff4e50'] }, // warm orange → peach → reddish
  { angle: 210, colors: ['#4e54c8', '#8f94fb', '#ff6a88'] }, // deep indigo → periwinkle → pink
  { angle: 295, colors: ['#30cfd0', '#330867', '#ff9a9e'] }, // teal → deep purple → soft pink
  { angle: 135, colors: ['#f7971e', '#ffd200', '#d4145a'] }, // bright orange → yellow → raspberry
  { angle: 50, colors: ['#ee9ca7', '#ffdde1', '#f5b041'] }, // dusty pink → pale → warm gold
];
