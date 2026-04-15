function adicionarTarefa() {
    const input = document.getElementById("tarefaInput");
    const texto = input.value;
  
    if (texto === "") return;
  
    const li = document.createElement("li");
    li.textContent = texto;
  
    li.onclick = function() {
      li.classList.toggle("concluida");
    };
  
    document.getElementById("listaTarefas").appendChild(li);
  
    input.value = "";
  }