let itens = [];

const lista = document.getElementById("lista");

function mostrarLista() {
  if (itens.length === 0) {
    lista.textContent = "Nenhum item cadastrado.";
    return;
  }

  lista.textContent = itens
    .map((item, indice) => `${indice} - ${item}`)
    .join("\n");
}

function indiceValido(indice) {
  return Number.isInteger(indice) && indice >= 0 && indice < itens.length;
}

function menu() {
  let opcao;

  do {
    opcao = prompt(
      "MENU\n" +
      "1 - Adicionar item\n" +
      "2 - Mostrar todos os itens\n" +
      "3 - Mostrar item por índice\n" +
      "4 - Atualizar item\n" +
      "5 - Remover primeiro item\n" +
      "6 - Remover último item\n" +
      "7 - Remover item por índice\n" +
      "0 - Sair"
    );

    if (opcao === null || opcao === "0") {
      alert("Você saiu do sistema.");
      break;
    }

    switch (opcao) {
      case "1": {
        const item = prompt("Digite o item:");
        if (item !== null && item.trim() !== "") {
          itens.push(item.trim());
          alert("Item adicionado.");
        }
        break;
      }

      case "2":
        mostrarLista();
        alert(itens.length === 0 ? "Nenhum item cadastrado." : itens.join("\n"));
        break;

      case "3": {
        const indice = Number(prompt("Digite o índice do item:"));
        if (indiceValido(indice)) {
          alert(`Item ${indice}: ${itens[indice]}`);
        } else {
          alert("Índice inválido.");
        }
        break;
      }

      case "4": {
        const indice = Number(prompt("Digite o índice do item:"));

        if (!indiceValido(indice)) {
          alert("Índice inválido.");
          break;
        }

        const novoItem = prompt("Digite o novo valor:");
        if (novoItem !== null && novoItem.trim() !== "") {
          itens[indice] = novoItem.trim();
          alert("Item atualizado.");
        }
        break;
      }

      case "5":
        if (itens.length === 0) {
          alert("Nenhum item para remover.");
        } else {
          alert(`Item removido: ${itens.shift()}`);
        }
        break;

      case "6":
        if (itens.length === 0) {
          alert("Nenhum item para remover.");
        } else {
          alert(`Item removido: ${itens.pop()}`);
        }
        break;

      case "7": {
        const indice = Number(prompt("Digite o índice do item:"));

        if (indiceValido(indice)) {
          alert(`Item removido: ${itens.splice(indice, 1)[0]}`);
        } else {
          alert("Índice inválido.");
        }
        break;
      }

      default:
        alert("Opção inválida.");
    }

    mostrarLista();
  } while (opcao !== "0");
}

document.getElementById("abrir-menu").addEventListener("click", menu);

mostrarLista();