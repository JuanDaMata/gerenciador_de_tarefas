const listaDeTarefas = [];

function verificarTarefa (indiceTarefa) {
    if (isNaN(indiceTarefa)) {
        return "Você precisa digitar um índice.";
    } else if (indiceTarefa < 0 || indiceTarefa >= listaDeTarefas.length) {
        return `A tarefa de indice ${indiceTarefa} não foi encontrada, por favor tente novamente.`;
    }
    return null;
}

const adicionarTarefa = function () {
    const tarefa = prompt("Digite a tarefa que deseja adicionar: ");

    if (tarefa === "" || tarefa === null) {
        console.log("Você precisa digitar uma tarefa.");
    } else {
        listaDeTarefas.push(tarefa);
        console.log("Tarefa adicionada com sucesso!");
    }
}

const listarTarefas = () => {
    const tarefas = [];
        
    if (listaDeTarefas.length === 0) {
        console.log("A lista de tarefas está vazia");    
    } else {
        for (let indice = 0; indice < listaDeTarefas.length; indice++) {
        const tarefa = listaDeTarefas[indice];
        const tarefaComIndice = `${tarefa} [${indice}]`;
        tarefas.push(tarefaComIndice);
        }
        console.log(tarefas.join("\n\n"));
    }
}

const removerTarefa = () => {
    const indiceTarefa = parseInt(prompt("Digite o Indice da tarefa que deseja remover: "));
    const naoValidado = verificarTarefa(indiceTarefa);

    if (naoValidado) {
        console.log(naoValidado);
    } else {
        listaDeTarefas.splice(indiceTarefa, 1);
        console.log("Tarefa removida com sucesso!");
    }
}

const atualizarTarefa = () => {
    const indiceTarefa = parseInt(prompt("Digite o indice da tarefa que deseja atualizar: "));
    const tarefa = listaDeTarefas[indiceTarefa]
    const naoValidado = verificarTarefa(indiceTarefa);

    if (naoValidado) {
        console.log(naoValidado);
    } else {
        const novaTarefa = prompt("Digite a nova tarefa: ");
        listaDeTarefas.splice(indiceTarefa, 1, novaTarefa);
        console.log(`A tarefa ${tarefa} foi atualizada para: ${novaTarefa}.`);
    }
}

const concluirTarefa = () => {
    const indiceTarefa = parseInt(prompt("Digite o indice da tarefa que deseja concluir: "));
    const tarefa = listaDeTarefas[indiceTarefa];
    const naoValidado = verificarTarefa(indiceTarefa);

    if (naoValidado) {
        console.log(naoValidado);
    } else if (tarefa.includes("✅")) {
        console.log(`A tarefa de indice ${indiceTarefa} já foi concluída.`);
    } else {
        listaDeTarefas.splice(indiceTarefa, 1, `✅ ${tarefa}`);
        console.log("Tarefa marcada como concluída, para ver basta listar as tarefas.");
    }
    
}

const executarOperacoes = (funcaoCallback) => {
    return funcaoCallback();
}

const menu = () => {
    while (true) {
        const opcoes = parseInt(prompt(`
        ==========Menu==========
        [0] Sair
        [1] Adicionar Tarefa
        [2] Listar Tarefas
        [3] Remover Tarefa
        [4] Atualizar Tarefa
        [5] Concluir Tarefa
        ========================
        Selecione uma das opções:
    `));

        if (opcoes === 0) {
            alert("Encerrando lista de tarefas...");
            break;
        } else if (opcoes === 1) {
            executarOperacoes(adicionarTarefa);
            continue;
        } else if (opcoes === 2) {
            executarOperacoes(listarTarefas);
            continue;
        } else if (opcoes === 3) {
            executarOperacoes(removerTarefa);
            continue;
        } else if (opcoes === 4) {
            executarOperacoes(atualizarTarefa);
            continue;
        } else if (opcoes === 5) {
            executarOperacoes(concluirTarefa);
            continue;
        } else {
            alert("Opção inválida, por favor tente novamente.");
        }
    }
}

menu();
