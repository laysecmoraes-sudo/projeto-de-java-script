const button = document.querySelector('.button-add-task')
const input = document.querySelector('.input-task')
const listaCompleta = document.querySelector('.list-tasks')

let documentospj = []


function incluirdocumentonalista(){
   const posicaoEditando = input.getAttribute('data-editando');

    if (posicaoEditando !== null) {
        documentospj[posicaoEditando] = input.value; // altera o valor
        input.removeAttribute('data-editando'); // limpa o estado de edição
    } else {
        documentospj.push(input.value); // adiciona novo
    }

    input.value = ''; // limpa o campo
    mostrardocumentos();
}

   

function mostrardocumentos(){

    let novaLi = ''

    

    documentospj.forEach((documentos, posicao) => {
        novaLi= novaLi + `
        <li class="task">
        
                <img src="./img/editar.png" alt="Editar documento" onclick="editardocumento(${posicao})">

                <p>${documentos}</p>
                
                <img src="./img/trash.png" alt="Documento-excluido" onclick="deletardocumento(${posicao})">
        </li>
        
        `
    });

    listaCompleta.innerHTML = novaLi
}    

function editardocumento(posicao){
    input.value = documentospj[posicao];
    input.setAttribute('data-editando', posicao);
}
            
function deletardocumento(posicao){
    documentospj.splice(posicao, 1)
   mostrardocumentos()
}

button.addEventListener('click', incluirdocumentonalista)