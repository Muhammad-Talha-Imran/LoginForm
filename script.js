var unamev=0,emailv=0,passwordv=0,uconfirmv=0;
var uname=document.getElementById("name");
var email=document.getElementById("email");
var password=document.getElementById("pass");
var uconfirm=document.getElementById("confirmpass");
var errorCheck = false;
var perrorCheck = false;
function clickk(){   
 unamev=document.getElementById("name").value;
 emailv=document.getElementById("email").value;
 passwordv=document.getElementById("pass").value;
 uconfirmv=document.getElementById("confirmpass").value;

 
 if(unamev==0 && emailv==0 && passwordv==0 && uconfirmv==0){
    console.error("Fill all the field first!")
    errorCheck=true;
 }
 else{
    if(passwordv != uconfirmv){
        console.error("Password does not match!");
        perrorCheck=true;
    }
    else{
        perrorCheck=false;
    }
    if(localStorage.length>=1){
        console.error("You Already Signup!")
        errorCheck=true;
    }
    else if(perrorCheck==false){
    localStorage.setItem("username", unamev);
    localStorage.setItem("email", emailv);
    localStorage.setItem("password", passwordv);
    errorCheck=false;
    }
    
 }
 if(errorCheck != true && perrorCheck != true){
    alert("Signup Successfull!");
    document.getElementById("signup").setAttribute("href","login.html");


 }
 else{
    alert("Unable to SignUp :(");
 }
 uname.value="";
 email.value="";
 password.value="";
 uconfirm.value="";
}