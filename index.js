const images = ["images/img/photo-1.avif", "images/img/photo-2.avif","images/img/photo-3.avif",
   "images/img/photo-4.avif","images/img/photo-5.avif"
];

const slider = document.getElementById("slider");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;
nextBtn.addEventListener("click",()=> {
   index++;
   if(index >=images.length)
      index = 0;
     slider.src = images[index];
      
})

  prevBtn.addEventListener("click",() => {
   index--;
   if(index < 0) 
      index = images.length - 1;
      slider.src = images[index];
   
  })