let btn = document.querySelector("#startBtn");
let progress = document.querySelector("#progress");
let percent= document.querySelector("#percent");
let h2= document.querySelector("h2");
let count = 0;

btn.addEventListener("click", function(){
  let intv = setInterval(function(){
    if(count<=99){
      count++;
      progress.style.width = `${count}%`;
      percent.textContent = `${count}%`;
    }else{
       h2.textContent = "Downloded"
       document.querySelector("#startBtn").textContent = "complete"
       clearInterval(intv)
    }
  },30)
})
