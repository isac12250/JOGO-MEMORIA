//Classe para gerir as ações do tabuleiro
class BoardManager{
    //Depedencias
    cardManager; //Objeto que manipula as cartas dentro do tabuleiro

    //Elementos DOM
    node; //Os elemtos DOM que referenciam o tabuleiro

    //Números
    numImgs; //Números de diferentes imagens na biblioteca
    curNumCard; //Quantidade atual de cartas no tabuleiro

    //Constructor
    constructor(id, numImgs, cardManager){
        //Pegar o DOM do tabuleiro e sua id
        this.node = document.getElementById(id);
        //Colocar as outras propriedades
        this.numImgs = numImgs;
        this.cardManager = cardManager;
    }


    //Limpa o tabuleiro removendo as cartas
    clear(){
        this.node.innerHTML = "";
    }

    //Adicionar o quantidade de espaços de cartas no tabuleiro
    fill(numberCards){
        //Testar se existe um número suficientes para o jogo
        if(numberCards>2*this.numImgs){
            // Mostra mensagem de erro
            console.error(`Error: Não tem imagens sufientes para ${numberCards} cartas.`)
            //Ajustar o número de cartas para o jogo continuar
            numberCards = 2*this.numImgs;
        }

        //numberCards precisa se um inteiro
        numberCards=parseInt(numberCards);
        //Configurar curNumCard
        this.curNumCard = numberCards;

        this.clear(); //Limpando o tabuleiro
        this.genRamdonList(numberCards).forEach((number)=>{
            this.addCard(this.cardManager.gen(number)); //Colocando uma carta no tabuleiro
        })

        this.adjustCSS();
    }

    //Adiciona uma carta ao tabuleiro
    addCard(card){
        this.node.appendChild(card)
    }

    //Gera uma lista aleatória
    genRamdonList(size){
        //Criar a lista com os números de 1 até o tamanho máximo
        let list = Array(size/2).fill().map((_,i)=>i+1);
        console.log({list});
        //Dobrar a lista e embaralhar ela
        list = [...list,...list].sort(() => Math.random()-0.5);
        return list
    }

    //Ajustar o CSS para caber todas as cartas no tabuleiro
    adjustCSS(){
        //Calcular o numero de colunas que vai precisar
        let cols = Math.sqrt(this.curNumCard);
        //Calucar o tamanho da carta
        let size = (100/cols - 1);
        // Transforma o tamanho em stirng pro CSS
        size+='vmin';

        //Configurar as propriedades do CSS
        document.documentElement.style.setProperty("--numCols", cols);
        document.documentElement.style.setProperty("--size", size);
    }

    check(){
        //pega todas as cartas que foram acertadas
        let flipped = document.getElementsByClassName('matched');
        //retorna verdadeiro se o numero acertadas for igual ou maior que o numero de cartas do jogo
        return flipped.length >= this.curNumCard;
    }
}