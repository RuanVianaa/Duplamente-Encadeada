const minhaLista = new LinkedList();
//---------------------------------------------------------------------------------------------
function limpaInputs() {
  document.getElementById("txtnovaTarefa").value = "";
  document.getElementById("txtnovaPrioridade").value = "";
  document.getElementById("txtIndice").value = "";
  document.getElementById("txtnovaTarefa").focus();
}
//--------------------------------------------------------------------------------------------
function leiaDadosTarefa() {
  const descricao = document.getElementById("txtnovaTarefa").value.trim();
  const prioridade = document.getElementById("txtnovaPrioridade").value.trim();
  if (descricao === "" || prioridade === "") {
    alert("Preencha os campos de descrição e prioridade!");
    return null;
  }
  return new Tarefa(descricao, prioridade, obterDataAtual(), obterHoraAtual());
}
//--------------------------------------------------------------------------------------------
function adicionarElementoInicio() {
  const novaTarefa = leiaDadosTarefa();
  if (novaTarefa == null) return false;

  minhaLista.addFirst(novaTarefa);
  alert("Inserido!");
  atualizarLista();
  limpaInputs();
}
//------------------------------------------------------------------------------------------------------
function adicionarElementoFinal() {
  const novaTarefa = leiaDadosTarefa();
  if (novaTarefa == null) return false;

  minhaLista.addLast(novaTarefa);
  alert("Inserido!");
  atualizarLista();
  limpaInputs();
}
//--------------------------------------------------------------------------------------------
function adicionarIndice() {
  const novaTarefa = leiaDadosTarefa();
  if (novaTarefa == null) return false;

  const indice = document.getElementById("txtIndice").value.trim();
  minhaLista.addAtIndex(novaTarefa, indice);
  atualizarLista();
  limpaInputs();
}
//--------------------------------------------------------------------------------------------
// Remove do início e calcula o tempo gasto
function removerElementoInicio() {
  if (!minhaLista.isEmpty()) {
    const tarefaRealizada = minhaLista.removeFirst(); //remove do início
    const dataFim = obterDataAtual(); //pega a data atual para calcular o tempo gasto
    const horaFim = obterHoraAtual(); //pega a hora atual para calcular o tempo gasto
    const dias = calcularDiferencaDias(tarefaRealizada.data, dataFim); //calcula a diferença em dias
    const tempoHoras = calcularDiferencaHoras(tarefaRealizada.hora, horaFim); //calcula a diferença em horas e minutos
    const [horas, minutos] = tempoHoras.split(':'); //separa horas e minutos
    alert(
      `Tarefa realizada: ${tarefaRealizada.descricao}\n` +
      `Tempo para concluir: ${dias} dias, ${parseInt(horas)} horas e ${parseInt(minutos)} minutos.`
    ); //Mostra a mensagem de tarefa realizada e o tempo gasto
    atualizarLista();
  } else {
    alert("Lista de Tarefas Vazia");
  }
}
//--------------------------------------------------------------------------------------------
// Função para remover o ultimo elemento da lista
function removerElementoFinal() {
  if (!minhaLista.isEmpty()) {
    const tarefaRealizada = minhaLista.removeLast();
    mostrarMensagemRemocao(tarefaRealizada);
    atualizarLista();
  } else {
    alert("Lista de Tatefas Vazia");
  }
}
//--------------------------------------------------------------------------------------------
//Adicionar de forma ordenada por prioridade
function adicionarElementoPrioridade() {
  const novaTarefa = leiaDadosTarefa();
  if (novaTarefa == null) return false;

  // Usa o que foi criado na LinkedList para adicionar de forma ordenada por prioridade
  minhaLista.addOrdered(novaTarefa);
  
  alert("Inserido na ordem de prioridade!");
  atualizarLista();
  limpaInputs();
}
//--------------------------------------------------------------------------------------------
function mostrarMensagemRemocao(tarefaRealizada) {
  const mensagem = document.getElementById("mensagem-remocao");
  mensagem.innerHTML = "Tarefa realizada: " + tarefaRealizada.descricao;
  mensagem.style.display = "block";
}
//--------------------------------------------------------------------------------------------
//Remove uma tarefa específica ao clicar nela
function removerPorClique(index) {
  const removida = minhaLista.removeAtIndex(index); //remove a tarefa na posição do clique
  if (removida) {
    alert("Tarefa removida: " + removida.descricao);
    atualizarLista(); // Atualiza a tela
  }
}
//--------------------------------------------------------------------------------------------
// Função para atualizar a exibição da fila (Com o clique para remover ativado)
function atualizarLista() {
  const listaTarefas = document.getElementById("list_listadeTarefas");
  const lblTarefas = document.getElementById("lblmostraTarefas");
  listaTarefas.innerHTML = ""; // limpar antes de mostrar
  if (!minhaLista.isEmpty()) {
    lblTarefas.innerHTML = "Lista de Tarefas";
    let index = 0; // Contador para saber em qual posição a tarefa está na lista
    for (const tarefa of minhaLista) {
      const novaLinha = document.createElement("li");
      novaLinha.innerHTML = tarefa.toString();
      novaLinha.onclick = (function(posicao) { //vai salvar o indice certo da tarefa
        return function() {
          removerPorClique(posicao); // Chama a remoção passando o índice certo!
        };
      })(index);
      listaTarefas.appendChild(novaLinha);
      index++; // Avança para a próxima posição
    }
  } else {
    lblTarefas.innerHTML = "Lista de Tarefas Vazia";
  }
}
//--------------------------------------------------------------------------------------------
function tarefaMaisAntiga() {
  if (minhaLista.isEmpty()) {
    return alert("Lista de Tarefas Vazia"); //verifica se a lista está vazia
  }
  let tarefaAntiga = minhaLista.getFirst(); //inicia a tarefa mais antiga como a primeira da lista
  //percorre a lista para encontrar a tarefa mais antiga comparando as datas e horas
  for (const tarefaAtual of minhaLista) { 
        if (isMenor(tarefaAtual.data, tarefaAtual.hora, tarefaAntiga.data, tarefaAntiga.hora)) {
            tarefaAntiga = tarefaAtual; 
        }
    }
  alert("Tarefa mais antiga: " + tarefaAntiga.toString()); // mostra a tarefa mais antiga encontrada
}
