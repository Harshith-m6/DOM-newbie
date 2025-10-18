let anchor = document.getElementsByTagName("a")[0]
anchor.addEventListener("click", (a)=>{
    a.preventDefault();
    console.log("default action of tag is prevented")
})
let form = document.getElementsByTagName("form")[0]
form.addEventListener("submit" , (fr)=>
{
    fr.preventDefault();
    console.log("default action of form is prevented");
    
})

if(1===2) //conditions
{
    console.log("if statement is executed");
}else{
    console.log("else statement is executed");
    
}

let a=1;
let b =2;

if(a===b)
{
    console.log("if statement is executed");
    
}else if(b===b)
{
    console.log("else if condition is executed");
    
}else
{
    console.log("else statement is executed");
}

//if else ladder
if(a===b)
{
    console.log("id statement is executed");
}else if(a>b)
{
    console.log("else if statement is executed");
}else if(a<b)
{
    console.log("else if statement is executed b grtr than a");
}else
    console.log("else statement is executed");
    

    //nested if else
        if(a===a)
        {
            console.log("if statement is executed");
            if(0==false)
            {
                console.log("if inner is executed");
                
            }else{

                console.log("else inner statement is executed");
                
            }
        }

        

let handler = function()
{

    
}