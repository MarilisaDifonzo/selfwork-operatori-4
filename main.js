let numGattiTotali = 44;
let numGattiInFila = 6;

let numFile = Math.floor(numGattiTotali / numGattiInFila);
console.log(numFile);

let numRimastiFuori = numGattiTotali % numGattiInFila;
console.log(numRimasti);

let numMancanti = numGattiInFila - numRimastiFuori;
console.log(numMancanti);

console.log(`ci sono ${numFile} file di gatti e ne mancano ${numMancanti} per una nuova fila con un avanzo di ${numRimastiFuori}`);