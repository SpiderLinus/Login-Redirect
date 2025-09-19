const User = document.getElementById("userinput");
const Click = document.getElementById("btn");
const passcheck = document.getElementById("result")

var password = "thetruth";








Click.addEventListener("click", () => { 
    
    passcheck.style.color = "red";
   

    if (User.value === password) {
        
    }
   
    
    else {
        passcheck.innerHTML = "Wrong Password";
    }

   

    

});


