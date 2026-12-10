function validateForm(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("emailerror").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let valid=true;
    let userPattern = /^[A-Za-z][A-Za-z0-9_.]{7,}$/;
    if(!userPattern.test(username)){
        document.getElementById("userError").innerHTML = "Username must start with a letter and be at least 8 characters long.";
        valid=false;
    }
}