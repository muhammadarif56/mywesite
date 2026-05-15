// Active link highlight system
let links = document.querySelectorAll(".card");

links.forEach(link => {
  link.addEventListener("click", function () {
    
    // remove active from all
    links.forEach(l => l.classList.remove("active"));

    // add active to clicked
    this.classList.add("active");
  });
});