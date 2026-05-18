class LinkedList {
  #head;
  #tail;
  #qtd;

  constructor() {
    this.#head = null;
    this.#tail = null;
    this.#qtd = 0;
  }

  isEmpty() {
    return this.#head === null;
  }

  addFirst(novoDado) {
    const novoNo = new No(novoDado);
    if (this.isEmpty()) {
      this.#tail = novoNo;
    } else {
      novoNo.proximo = this.#head;
      this.#head.anterior = novoNo;
    }
    this.#head = novoNo;
    this.#qtd++;
    return true;
  }

  addLast(novoDado) {
    const novoNo = new No(novoDado);
    if (this.isEmpty()) {
      // vazia
      this.#head = novoNo;
    } else {
      novoNo.anterior = this.#tail;
      this.#tail.proximo = novoNo;
    }
    this.#tail = novoNo;
    this.#qtd++;
    return true;
  }

  addAtIndex(novoDado, posicao) {
    if (this.isEmpty() || posicao <= 0)
      // tanto se estiver vazio, quanto se for menor do que zero
      return this.addFirst(novoDado);
    if (posicao >= this.#qtd) return this.addLast(novoDado); // addLast e o addFirst ja possuem o #qtd++

    const novoNo = new No(novoDado);
    let aux = this.#head;
    let posAtual = 0;

    while (posAtual < posicao - 1) {
      // é necessário parar uma posição anterior a que eu quero inserir
      aux = aux.proximo;
      posAtual++;
    }
    novoNo.anterior = aux;
    novoNo.proximo = aux.proximo;
    aux.proximo = novoNo;
    novoNo.proximo.anterior = novoNo;
    this.#qtd++;
    return true;
  }
  //------------------------------------------------------------------------------
  // Método para adicionar um elemento de forma ordenada com base na prioridade
  addOrdered(novoDado) {
    if (this.isEmpty() || novoDado.prioridade < this.#head.dado.prioridade) {
      return this.addFirst(novoDado);
    } // Se a nova tarefa tem prioridade maior ou igual à última, adiciona no final
    let atual = this.#head; // Começa a busca a partir do início da lista
    while (
      atual.proximo !== null &&
      atual.proximo.dado.prioridade <= novoDado.prioridade
    ) {
      atual = atual.proximo;
    } //se chegou no final ou achou algo mais importante, insere o novo nó depois do atual
    if (atual.proximo === null) {
      return this.addLast(novoDado);
    } // Insere o novo nó entre o atual e o próximo
    const novoNo = new No(novoDado); // Cria um novo nó com o dado a ser inserido
    novoNo.proximo = atual.proximo; // O próximo do novo nó aponta para o próximo do atual
    novoNo.anterior = atual; // O anterior do novo nó aponta para o atual
    atual.proximo.anterior = novoNo; // O anterior do próximo do atual aponta para o novo nó
    atual.proximo = novoNo; // O próximo do atual aponta para o novo nó
    this.#qtd++;
    return true;
  }

  removeFirst() {
    if (this.isEmpty()) return null;

    const dadoRemovido = this.#head.dado;
    this.#head = this.#head.proximo;
    if (this.#head === null) this.#tail = null;
    else this.#head.anterior = null;

    this.#qtd--;
    return dadoRemovido;
  }

  removeLast() {
    if (this.isEmpty()) return null;

    const dadoRemovido = this.#tail.dado;
    this.#tail = this.#tail.anterior;
    if (this.#tail === null) this.#head = null;
    else this.#tail.proximo = null;

    this.#qtd--;
    return dadoRemovido;
  }

  get length() {
    return this.#qtd;
  }

  [Symbol.iterator]() {
    let noAtual = this.#head;
    return {
      next: function () {
        if (noAtual !== null) {
          let valor = noAtual.dado;
          noAtual = noAtual.proximo;
          return { value: valor, done: false };
        } else {
          return { done: true };
        }
      },
    };
  }
  //—----------------
  toString() {
    let noAtual = this.#head;
    let retorno = "";
    while (noAtual != null) {
      retorno += "| " + noAtual.dado;
      noAtual = noAtual.proximo;
    }
    return retorno;
  }
  //----------------
  getLast() {
    if (!this.isEmpty()) return this.#tail.dado;
    else return null;
  }

  getFirst() {
    if (!this.isEmpty()) return this.#head.dado;
    else return null;
  }

  //--------------------------------------------------------------------------------------------
  // Método para remover um elemento em uma posição específica
  removeAtIndex(posicao) {
    if (this.isEmpty() || posicao < 0 || posicao >= this.#qtd) {
      return null;
    } //remove do início ou do fim
    if (posicao === 0) {
      return this.removeFirst();
    } //remove do fim
    if (posicao === this.#qtd - 1) {
      return this.removeLast();
    } //remove do meio
    let atual = this.#head;
    let posAtual = 0;
    while (posAtual < posicao) {
      atual = atual.proximo;
      posAtual++;
    } //encontrou o nó a ser removido
    const dadoRemovido = atual.dado;
    atual.anterior.proximo = atual.proximo;
    atual.proximo.anterior = atual.anterior;
    this.#qtd--;
    return dadoRemovido;
  }
}
