// let paragraph=document.querySelector("#text1");
 // console.log(paragraph);
 // let pvalue=paragraph.innerText
 // console.log(pvalue);
 // paragraph.innerText="i am dom";
 // paragraph.classList.add("paraclass");
 // paragraph.classList.remove("removeclass");
// paragraph.classList.toggle("removeclass");
// function showdata(event){
//  event.preventDefault();
// let username=document.querySelector("#username");
// let usernamevalue=username.value;
// let resulttext=document.querySelector("#userresult");
// resulttext.innerText=usernamevalue;
// username.value=" ";
// let password=document.querySelector("#password");
// let passwordvalue=password.value;
// let resultpassword=document.querySelector("#passwordresult");
// resultpassword.innerText=passwordvalue;
// password.value=" ";
// let email=document.querySelector("#email");
// let emailvalue=email.value;
// let resultemail=document.querySelector("#emailresult");
// resultemail.innerText=emailvalue;
// email.value=" ";
// let number=document.querySelector("#number");
// let numbervalue=number.value;
// let resultnumber=document.querySelector("#numberresult");
// resultnumber.innerText=numbervalue;
// number.value=" ";
// }
function radiobutton(event){
    event.preventDefault();
    let radiobuttons=document.querySelectorAll(".gender");
    // console.log(radiobutton);
    radiobuttons.forEach(radio => {
          if(radio.checked){
            console.log(radio.value);
          }
        // console.log(radio);
    });
}