var unamev=0,emailv=0,passwordv=0;
var uname=document.getElementById("name");
var email=document.getElementById("email");
var password=document.getElementById("pass");
var errorCheck = false;
function login(){   
    unamev=document.getElementById("name").value;
    emailv=document.getElementById("email").value;
    passwordv=document.getElementById("pass").value;
    if(unamev==0 && emailv==0 && passwordv==0){
        alert("Fill all the field first!");
        errorCheck=true;
     }
     else{
        if(unamev==localStorage.getItem("username") &&
        emailv==localStorage.getItem("email") &&
        passwordv==localStorage.getItem("password")){
            document.getElementById("main").style.display="none";
            document.getElementById("w1").style.display="none";
            document.getElementById("welcome").style.display="block";
            document.getElementById("content").style.display="block";
        }
        else{
            alert("Incorrect Details");
        }
        
     }
    }
   