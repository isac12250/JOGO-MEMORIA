//Factory
function urlBuilder(number){
    //Converter o número para string
    number+="";
    //Adicionar 0 aos números de 1 a 9
    number = number.padStart(2,'0');

    return `images/heros/card${number}.jpeg`
}

//Objetos de instancias
let card = new CardManager(urlBuilder);
let board = new BoardManager("board", 50, card)

//Elementos Dom
let menu = document.getElementById("menu");
let select = document.getElementById("numCards");
let start = document.getElementById("start");

//Configuração do menu
for(let i = 4; i <= 10; i+=2) {//De 4 a 10
    let n = i*i; // Pega i²
    //Cria uma nova opção de seleção de quantidade de cartas
    let op = document.createElement("option");

    //Colocar o valor quanto o conteudo da seleção
    op.value = n;
    op.innerHTML = n;

    //Adicionar a nova opção à página
    select.appendChild(op);
}

//Event Listeners
start.addEventListener('click', ()=>{
    menu.classList.add('hidden');
    board.node.classList.remove('hidden');
    board.fill(select.value)
})

board.node.addEventListener('click', ()=>{
    if(board.check()){
        setTimeout(()=>{
            menu.classList.remove('hidden');
            board.node.classList.add('hidden');
        }, 2000);
    }
})

//Development code
//start.click();