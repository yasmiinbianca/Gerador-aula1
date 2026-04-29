'frases famosas da cultura pop
let frases = [
    "Luke eu sou seu pai! Star Wars",
    "Não sei, só sei que foi assim. - O Auto da Compadecida",
    "Eu voltarei. O Exterminador do Futuro",
    "Vingadores, avante! - Vingadores Ultimato",
    "Dobby não tem mestre, Dobby é elfo livre! - Harry Potter",
    "Eu sou a velocidade - The Flash",
    "Eu vou ser o Rei dos Piratas! - One Piece",
    "Um ninja deve ser através da decepção. - Kakashi (Naruto)",
    "Nada na vida pode ser obtido sem uma espécie de sacrifício. - Full Metal Alquimist",
]

let cliques = 0; //contador de frases geradas

function gerarFrases(){
    //sorteia um numero entre 0 e a quantidade de frases
    let indice = Math.floor(Math.random() * frases.lenght):

    let fraseEscolhida = frases[indice]; //pega a frase

    cliques = cliques+1; //aumenta 1 no contador a cada clique

    document.getElementById("frase").innerText = fraseEscolhida;

    document.getElementById("contador").innerText = "Frases geradas: "+cliques;
}