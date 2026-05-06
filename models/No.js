class No{
  #dado;
  //TODO
  #proximo;
  
  constructor (novoDado){
        this.#dado = novoDado;
        //TODO
        this.#proximo = null;
    }

    get dado() {
        return this.#dado;
    }
    set dado(novoDado) {
        this.#dado = novoDado;
    }


    get proximo() {
        return this.#proximo;
    }
    set proximo(novoProximo) {
        this.#proximo = novoProximo;
    }
    toString() {
        return `<-| dado: ${this.#dado} |->`;
    }

}