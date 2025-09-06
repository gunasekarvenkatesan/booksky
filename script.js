

var add = document.querySelector(".add-book")
var pop = document.querySelector(".pop")
var btn2 = document.getElementById("btn1")

btn2.addEventListener("click",function(){
    add.style.display="block"
    pop.style.display="block" 
})

var cancel = document.getElementById("cancel")

cancel.addEventListener("click",function(event){
    event.preventDefault()
    add.style.display="none"
    pop.style.display="none"
})


// main-box , sub-box, book-title, book-author, book-text  

var box1 = document.querySelector(".main-box")

var title = document.getElementById("book-title")
var author = document.getElementById("book-author")
var text = document.getElementById("book-text")
var adding = document.getElementById("add")
var theme = document.getElementById("main-theme");

adding.addEventListener("click",function(event){
    event.preventDefault()

    var div=document.createElement("div")
    div.setAttribute("class","sub-box")
    div.innerHTML=`<h2>${title.value}</h2>
                <h4>${author.value}</h4>
                <p>${text.value}</p>

                <button id="delete" onclick="main(event)"> Delete</button>`

    box1.append(div)
    add.style.display="none";
    pop.style.display="none";

    if(theme.style.backgroundColor == "black")
    {
        div.style.backgroundColor = "white";
        div.style.color = "black";
       
    }
    
    else
    {
        div.style.backgroundColor = "black";
        div.style.color = "white";
        
    }

})

var can = document.getElementById("delete")

function main(event)
{
    event.target.parentElement.remove(can)
} 

let dark_theme = document.getElementById("theme");

let sub_box = document.querySelector(".sub-box");
let text1 = document.getElementById("text")

 dark_theme.addEventListener("click",function(){

    if(theme.style.backgroundColor == "black" )
    {
        theme.style.backgroundColor = "white";
        sub_box.style.backgroundColor = "black";
        sub_box.style.color = "white";
        dark_theme.style.backgroundColor = "black";
        dark_theme.style.color = "aqua";
        text1.style.color = "aqua"
        
        // Apply to all sub-boxes

        document.querySelectorAll(".sub-box").forEach(box =>
         {
            box.style.backgroundColor = "black";
            box.style.color = "white";
           
        });

    }

    else 
    {
        theme.style.backgroundColor = "black";
        sub_box.style.backgroundColor = "white";
        sub_box.style.color = "black";
        dark_theme.style.backgroundColor = "white";
        dark_theme.style.color = "black";
       

        // Apply to all sub-boxes
        document.querySelectorAll(".sub-box").forEach(box => 
        {
            box.style.backgroundColor = "white";
            box.style.color = "black";
            
        });

    }
})