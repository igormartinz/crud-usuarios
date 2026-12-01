function formataData(data) {
    let dataFormatada = new Date(data).toLocaleDateString('pt-br');

    return dataFormatada;
}

async function buscaUsuarios() {
    const listaUsuarios = document.getElementById('lista-usuarios');

    try {
        const resultado = await fetch('http://localhost:3000/usuarios');
        const usuarios = await resultado.json();

        listaUsuarios.innerHTML = '';

        usuarios.forEach(usuario => {
            const linha = document.createElement('tr');

            linha.innerHTML = `
                <th scope="row">${usuario.id}</th>
                <td>${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td>${usuario.senha}</td>
                <td>${formataData(usuario.create_time)}</td>
                <td class="col-acoes">
                    <button class="me-2" data-bs-toggle="dialog"
                        data-bs-target="#modalEditarUsuario">Editar</button>
                    <button class="">Excluir</button>
                </td>
            `

            listaUsuarios.appendChild(linha);
        })

    } catch (erro) {
        console.error(erro);
    }
}

async function criaUsuario(event) {
    event.preventDefault();

    const form = document.getElementById('form-criar-usuario');

console.log('cheguei');

    const usuario = {
        nome: form.nome.value,
        email: form.email.value,
        senha: form.senha.value
    };

    console.log(form)
    console.log(usuario)

    try {
        const resposta = await fetch('http://localhost:3000/usuarios', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

        console.log(resposta.status);
        
        const resultado = await resposta.json();

        if(!resposta.ok){
            throw new Error(resultado.mensagem)
        }

        console.log(resultado)

    } catch (erro) {
        console.error(erro);
    }
}

document.getElementById('form-criar-usuario').addEventListener('submit', criaUsuario);
document.addEventListener('DOMContentLoaded', buscaUsuarios);