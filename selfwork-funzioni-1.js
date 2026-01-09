// Funzione che simula i tiri di un giocatore
function giocaDadi(numeroTiri) {
  let punteggio = 0;

  for (let i = 0; i < numeroTiri; i++) {
    // Genera un numero casuale tra 1 e 6
    let tiro = Math.floor(Math.random() * 6) + 1;
    punteggio += tiro;
  }

  return punteggio;
}

// Chiediamo all'utente il numero di tiri
let tiri = Number(prompt('Quanti tiri devono essere effettuati?'));

// Punteggi dei due giocatori
let punteggioGiocatore1 = giocaDadi(tiri);
let punteggioGiocatore2 = giocaDadi(tiri);

// Stampa dei punteggi
console.log('Punteggio Giocatore 1: ' + punteggioGiocatore1);
console.log('Punteggio Giocatore 2: ' + punteggioGiocatore2);

// Determinazione del vincitore
if (punteggioGiocatore1 > punteggioGiocatore2) {
  console.log('Vince il Giocatore 1');
} else if (punteggioGiocatore2 > punteggioGiocatore1) {
  console.log('Vince il Giocatore 2');
} else {
  console.log('Pareggio');
}
