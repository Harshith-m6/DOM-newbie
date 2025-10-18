let inp = document.getElementsByTagName("input");
let out = document.getElementsByTagName("p")[0];

let handler1 =()=>{
    out.innerText=inp[0].value;
}

inp[0].addEventListener("click",handler1)