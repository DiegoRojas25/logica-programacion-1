const prompt = require("prompt-sync")();

const a = Number(prompt("Digita el primer numero: "));
const b = Number(prompt("Digita el segundo numero: "));
const c = Number(prompt("Digita el tercer numero: "));

if(a>b){
    if(a>c){
        if(b>c){
            console.log(a,b,c);
            console.log(c,b,a);
        }
        else{
            console.log(a,c,b);
            console.log(b,c,a);
        }
    }
    else{
        console.log(c,a,b);
        console.log(b,a,c);
    }
}
else{
    if(a>c){
        console.log(b,a,c);
        console.log(c,a,b);
    }
    else{
        if(c>b){
            console.log(c,a,b);
            console.log(b,a,c);

        }
        else{
            console.log(b,c,a);
            console.log(a,c,b);
        }
    }
}

