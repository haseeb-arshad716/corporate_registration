let radioYes = document.getElementById("secpYes");
let radioNo = document.getElementById("secpNo");
let next = document.querySelector(".next")
console.log(radioYes);

radioYes.addEventListener("click", ()=>{
    if (radioYes.checked){
        next.disabled = false;
        console.log("yes checked");
    }else{
        next.disabled = true;
        console.log("not checked");
    }
});