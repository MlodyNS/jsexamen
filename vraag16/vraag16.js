
var getallen = []

for (let i= 1;i<=5;i++){
    var input = parseInt(window.prompt(`geef getal ${i} in:`))
    getallen.push(input)
}
var groot = []
for(let getal of getallen){
    if (getal > 10){
        groot.push(getal)
    }
}
console.log(groot)
