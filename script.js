let button =document.querySelector("#next")
button.addEventListener("click",(e)=>{
   console.log("button is click")
   fetch('https://official-joke-api.appspot.com/random_joke')
        .then(response => response.json())
        .then(data => {
            console.log(data)
          document.getElementById("setup").textContent = data.setup;
          document.getElementById("punchline").textContent = data.punchline;
        })
})