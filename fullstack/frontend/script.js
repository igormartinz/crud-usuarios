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
                <th scope="row" class="text-center">${usuario.id}</th>
                <td class="nome-usuario">${usuario.nome}</td>
                <td>${usuario.email}</td>
                <td>${usuario.senha}</td>
                <td>${formataData(usuario.create_time)}</td>
                <td class="col-acoes">
                    <button class="me-2 btn-editar btn-solid theme-warning" data-bs-toggle="dialog"
                        data-bs-target="#modalEditarUsuario" data-id="${usuario.id}">Editar</button>
                    <button class="btn-deletar btn-solid theme-danger" data-id="${usuario.id}">Excluir</button>
                </td>
            `

            listaUsuarios.appendChild(linha);
        });

        // Eventos dos botões editar
        document.querySelectorAll('.btn-editar').forEach(botao => {
            botao.addEventListener('click', () => {
                const id = botao.dataset.id;

                const usuario = usuarios.find(usuario => String(usuario.id) === String(id));

                const form = document.getElementById('form-editar-usuario');

                form.id.value = usuario.id;
                form.nome.value = usuario.nome;
                form.email.value = usuario.email;
                form.senha.value = usuario.senha;
            });
        });


        // Eventos dos botões deletar
        document.querySelectorAll('.btn-deletar').forEach(botao => {
            botao.addEventListener('click', () => {
                const id = botao.dataset.id;
                deletarUsuario(id);
            })
        });

    } catch (erro) {
        console.error(erro);
    }
}

async function criaUsuario(event) {
    event.preventDefault();

    const form = document.getElementById('form-criar-usuario');

    const usuario = {
        nome: form.nome.value,
        email: form.email.value,
        senha: form.senha.value
    };

    try {
        const resposta = await fetch('http://localhost:3000/usuarios', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(usuario)
        });

        form.reset()

        document.querySelector('[data-bs-dismiss="dialog"]').click()

        buscaUsuarios();

        alert('Usuário criado com sucesso!');
        
    } catch (erro) {
        console.error(erro);
        alert('Erro ao criar usuário!');
    }
}

async function editaUsuario(event) {
    event.preventDefault();

    const form = document.getElementById('form-editar-usuario');

    const usuario = {
        "nome": form.nome.value,
        "email": form.email.value,
        "senha": form.senha.value,
        "id": form.id.value
    };

    try {
        const resposta = await fetch('http://localhost:3000/usuarios', {
            method: "PUT",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(usuario)
        })

        document.querySelector('#form-editar-usuario [data-bs-dismiss="dialog"]').click()

        buscaUsuarios();

        alert('Usuário alterado com sucesso!');
        
    } catch (erro) {
        console.error(erro)
        alert('Erro ao alterar usuário!');
    }

}

async function deletarUsuario(id) {
    try {
        const resposta = await fetch('http://localhost:3000/usuarios', {
            method: 'DELETE',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({ "id": id })
        });

        buscaUsuarios();

        alert('Usuário removido com sucesso!');
    } catch (erro) {
        console.error(erro)
        alert('Erro ao remover usuário');
    }

}

document.getElementById('form-criar-usuario').addEventListener('submit', criaUsuario);
document.getElementById('form-editar-usuario').addEventListener('submit', editaUsuario);
document.addEventListener('DOMContentLoaded', buscaUsuarios);