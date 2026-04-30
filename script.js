//loops


console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');
console.log('Musa');

//for
//while
//do while

//for
//if you exactly know how many times to loop
for(let i=1;i<=10;i=i+1)
{
    console.log('Awan'+i);
}
for(let i=1;i<=10;i=i+2)
{
    console.log('Malik'+i);
}

//while
//if you only know condition but not time 

//                                      you
//                                      house
// while    

let ip=0;
let house=100;
while(ip!=house)
{
    ip=ip+1;
    console.log('Step taken'+ip);
}

let sp=0;
let ep=100;
while(sp!=ep)
{
    sp=sp+1;
    console.log('Step taken'+sp);
}

//do while
//similar to while but it runs code first and condition checked at end
 do {
ip=ip+1;
console.log('Step Taken'+ip);
 }
 while(ip<=house)


// game
//guess the input

let number=40;
let guess=0;
do{
    guess=parseInt(prompt("Guess a number"))
    if(guess==number){
        
        alert('Winner')
        break;
    }
}
while(guess!=0)