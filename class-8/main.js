//form handling
const form = document.getElementById("form");
const error = document.getElementById("error");
form.addEventListener("submit", function(event){
    event.preventDefault();
    const gmail= document.getElementById("gmail").value;
    const pass= document.getElementById("pass").value;
    if(pass === ""){
        error.textContent= "Passward is requard !";
      }
    else{
        console.log("Email address:",gmail,"Password:",pass);
        error.textContent="";
    }
});

//events
document.getElementById("event").addEventListener("click" , function(){
    alert("welcome to my page");
});
const box = document.getElementById("mybox");

box.addEventListener("mouseover", function(){
    box.style.background="green";
});
    box.addEventListener("mouseout", function(){
        box.style.background="lightblue";
    });

//event-2
document.getElementById("letter").addEventListener("input", function(e){
    document.getElementById("demo").textContent=e.target.value ;
});

//list 
const list = document.getElementById("option");
document.getElementById("New-Item").addEventListener("click",  function(){
    const newItem = document.createElement("li");
      newItem.textContent = "New-Item";
      list.appendChild(newItem);
});

 document.getElementById("remove").addEventListener("click", function() {
      if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);
      }
    });
    //create
document.getElementById("new-add").addEventListener("click", function() {
      const box = document.createElement("div");
      box.className = "box";

      const randomColor = Math.floor(Math.random()*16777215).toString(16).padStart(6,"0");
      box.style.backgroundColor = "#" + randomColor;

      box.addEventListener("click", function() {
        this.remove();
      });

      document.getElementById("abc").appendChild(box);
    });


