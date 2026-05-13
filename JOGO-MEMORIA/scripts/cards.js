//Classe para gerir a criação e ações
class CardManager{
    //Atributos
    flippedCards = new Set();
    urlFactory;

    //Constructor
    constructor(factory){
        this.urlFactory = factory
    }

    // Gerar uma nova carta baseada no numero do heroi
    gen(heroNumber){
        let template = document.getElementById("cardTemplate");
        let clone = template.content.cloneNode(true);
        let img = clone.querySelector('img');

        //Mudar a fonte da imagem
        img.setAttribute('src', this.urlFactory(heroNumber))

        clone.children[0].addEventListener('click', event => this.onClick(event))

        return clone; // retornar o clone modificado
    }

    //Lidar com eventos de clique
    onClick(event){
        if(this.flippedCards.size != 2){
            this.flip(event.target);
            if (this.flippedCards.size >=2){
                setTimeout(() => {this.endTurn()}, 1000);
            }
        }

    }

    //Gira a carta recebida
    flip(cardNode){
        cardNode.children[0].classList.add('selected');
        //Adicionar a carta para o Set para checagem
        this.flippedCards.add(cardNode);
    }

    //Desgirar a carta recebida
    unFlip(cardNode){
        cardNode.children[0].classList.remove('selected');
    }

    //Colocar a carta combina como marcada
    disable(cardNode){
        cardNode.children[0].classList.add('matched');
        this.unFlip(cardNode);
    }

    // Métodos do turno

    //Verificar se as cartas são iguais
    check(){
        //Transformar em array e mapea-los
        let urls = [...this.flippedCards].map((card)=>{
            //retornando a fonte da imagem da carta
            return card.querySelector('img').src;
        })

        //Comparar se a fonte de imagem das duas cartas são iguais
        return urls[0] == urls[1];
    }

    //Finalizar o turno
    endTurn(){
        // escolher a função de finalizar o turno
        // se a carta for igual, desabilita
        // senão desvira elas
        let handler = this.check() ? (card)=>this.disable(card) : this.unFlip;
        // Rodar o resultado do handler em ambas as cartas
        this.flippedCards.forEach(handler);
        // limpar o set
        this.flippedCards.clear();
    }
}