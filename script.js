//Buscar os elementos no DOM
const form = document.getElementById('formInclusao');
const descricao = document.getElementById('descricao');
const dataConclusao = document.getElementById('dataConclusao');
const prioridade = document.getElementById('prioridade');
const editIndex = document.getElementById('editIndex');
const tableBody = document.getElementById('tableBody');

//Array para armazenar os objetos tarefa
let tarefas = [];

//Escutar a ocorrência do evento submit do formulário e executar a arrow function (callback)
//que recebe as informações do evento (e) como parâmetro
form.addEventListener('submit', (e) => {
  e.preventDefault(); //cancela o carregamento automático da tela ao enviar/submeter o formulário.
                      //Assim, fica possível atribuir os valores dos inputs a variáveis

  //Objeto tarefa
  const tarefa = {
    descricao: descricao.value,
    dataConclusao: new Date(dataConclusao.value).toLocaleDateString('pt-BR'),
    prioridade: prioridade.value
  };
  //Decisão sobre adicionar ou editar a tarefa com base no input oculto do formulário
  if (editIndex.value === '') {
    tarefas.push(tarefa); // Adicionar
  } else {
    tarefas[editIndex.value] = tarefa; // Editar
    editIndex.value = '';
  }

  form.reset(); //limpar o formulário
  atualizarTable(); //chama a função que atualiza a tabela
});

//Adiciona linhas na tabela com os dados da tarefa
function atualizarTable() {
  tableBody.innerHTML = ''; //adiciona script html vazio ao elemento tbody para acrescentar linhas na tabela
  //Percorre o array de tarefas e cria uma linha (tr e td) para cada tarefa e acrescenta à tabela
  //Quando a página é recarregada, os dados da tabela se perdem. Para persistirem, pode-se usar o local storage.
  tarefas.forEach((tarefa, index) => {
    const row = `
      <tr>
        <td>${tarefa.descricao}</td>
        <td>${tarefa.dataConclusao}</td>
        <td>${tarefa.prioridade}</td>
        <td>
          <button class="btn btn-success" onclick="editTask(${index})">Editar</button>
          <button class="btn btn-danger" onclick="deleteTask(${index})">Excluir</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

//Funções globais com uso do objeto window. Escopo global, disponível para usar/chamar em qualquer lugar do html
//Para uso no evento onclick dos botões de edição e exclusão de tarefas.
window.editTask = function(index) {
  const tarefa = tarefas[index];
  descricao.value = tarefa.descricao;
  prioridade.value = tarefa.prioridade;
  // Converter data dd/mm/yyyy → yyyy-mm-dd
  const parts = tarefa.dataConclusao.split('/');
  dataConclusao.value = `${parts[2]}-${parts[1].padStart(2,'0')}-${parts[0].padStart(2,'0')}`;
  editIndex.value = index;
}

window.deleteTask = function(index) {
  tarefas.splice(index, 1);
  atualizarTable();
}
