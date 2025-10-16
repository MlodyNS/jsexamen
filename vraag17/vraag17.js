var aantal = parseInt(window.prompt('Hoeveel namen wil je ingeven?'))
var namen = []

for (let i=1 ; i<= aantal;i++){
    var input= window.prompt(`geef naam ${i} in:`)
    namen.push(input)
}
console.log(namen)

var groot = []
for(let naam of namen){
    if (naam.length > 5){
        groot.push(naam)
    }
}
console.log(groot)

console.log(groot.length)