let movies = [
  {
    name: "Inception",
    pic: "https://i.pinimg.com/1200x/e9/61/12/e96112e6785dc975433ebc471b4bc2be.jpg",
    bio: "A skilled thief enters dreams to steal secrets — and plants an idea instead."
  },
  {
    name: "Interstellar",
    pic: "https://i.pinimg.com/1200x/46/63/95/46639573fd4b919c9b7239ac00481d8c.jpg",
    bio: "Explorers journey through a wormhole in search of humanity’s new home."
  },
  {
    name: "The Dark Knight",
    pic: "https://i.pinimg.com/1200x/91/9e/1f/919e1f1f010065d33cf4193e94204e5e.jpg",
    bio: "Batman faces the Joker in a gripping battle for Gotham’s soul."
  },
  {
    name: "La La Land",
    pic: "https://i.pinimg.com/736x/a3/fe/19/a3fe1953058d51294b8c061a9f76ead7.jpg",
    bio: "A jazz pianist and an actress fall in love while chasing their dreams."
  },
  {
    name: "Avatar",
    pic: "https://i.pinimg.com/736x/85/8e/b8/858eb8b11420441e14ee961ac226a7f1.jpg",
    bio: "A marine on Pandora finds himself torn between duty and a new world."
  },
  {
    name: "Frozen",
    pic: "https://i.pinimg.com/736x/b1/63/7f/b1637f9b6917c766011db4e6278aa413.jpg",
    bio: "Two sisters discover love and magic as they try to save their kingdom."
  },
  {
    name: "The Lion King",
    pic: "https://i.pinimg.com/736x/05/fc/88/05fc88622b823b80ab8473cd087cb4f5.jpg",
    bio: "A young lion cub must reclaim his place as king of the Pride Lands."
  }
];



function showMovie(arr) {
    arr.forEach(function (movie) {
        const card = document.createElement("div")
        card.classList.add('card');

        const img = document.createElement('img')
        img.src = movie.pic
        img.classList.add("bg-img");



        const blurredlayer = document.createElement("div")
        blurredlayer.classList.add('blurred-layer');

        blurredlayer.style.backgroundImage = `url(${movie.pic})`

        const content = document.createElement("div")
        content.classList.add("content");


        const heading = document.createElement("h3")
        heading.textContent = movie.name;


        const para = document.createElement("p")
        para.textContent =  movie.bio;


        content.appendChild(heading)
        content.appendChild(para)

        card.appendChild(img)
        card.appendChild(blurredlayer)
        card.appendChild(content)


        document.querySelector(".cards").appendChild(card)

    })

};


showMovie(movies);

let inp = document.querySelector(".inp")

inp.addEventListener("input", () => {
  const value = inp.value.trim().toLowerCase();
  const newMovies = movies.filter(movie =>
    movie.name.toLowerCase().includes(value)
  );


  document.querySelector(".cards").innerHTML= '';
  showMovie(newMovies);

});










