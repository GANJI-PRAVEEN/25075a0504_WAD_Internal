

const validateDataAtSignup = () => {
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let gender = document.getElementById("gender").value;


    if(!username){
        alert("please enter username");
    }
    else if(!email){
        alert("please enter email")
    }
    else if(!check(email)){
        alert("Enter Correct Email");
    }
    else if(!password){
        alert("please enter password")
    }
    else if(password.length<6){
        alert("please enter password of min length 6");
    }
    else if(!gender){
        alert("please enter gender");
    }
    else if(gender!=='Male' && gender!=='Female' && gender!=='male' && gender!=='female'){
        alert("Gender should Male or Female only");
    }
    else{
        let res = document.getElementById("res");
        res.textContent="Passed all Validations. Successfully Registered ";
        let user = {
            username,email,password,gender
        }
        localStorage.setItem("user",JSON.stringify(user));
        console.log("user ",user);
    }
}


function check(email){
    if(email.includes('@'))return true;
    return false;
}


const validateDataAtLogin = () => {
        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;
         if(!username){
            alert("please enter username");
            return;
        }
        else if(!password){
            alert("please enter password");
            return;
        }
        else if(password.length<6){
            alert("please enter password of min length 6");
            return;
        }
        const userExist = JSON.parse(localStorage.getItem("user"));
        console.log(userExist)
        if(userExist.username===username && userExist.password===password){
            let res =  document.getElementById("res");
            res.textContent="Passed all Validations. Successfully Logged In";
            setTimeout(() => {
                window.location.href = "Dashboard.html"; 
            }, 1000);
        }
        else{
            res.textContent = "user not exists";
        }
}