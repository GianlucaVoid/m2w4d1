//1 capire se un termine e contenuto in una stringa (grazie all'includes)
//2 rendere la ricerca case insensitive
let stringa = 'questo e un esercizio'
let stringaMinuscolo = stringa.toLowerCase()
let termine = 'Ciao'
let termineMinuscolo = termine.toLowerCase()

if (stringaMinuscolo.includes(termineMinuscolo)) {
    console.log(termine + ' e presente')
}
else {
    console.log("mi dispiace ma non c'e")
}






