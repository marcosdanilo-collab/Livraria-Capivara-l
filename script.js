let produtos = [
    {
        id: 1,
        nome: "As Crônicas de Bane",
        categoria: "Fantasia",
        autor: "Cassandra Clare, Sarah Rees Brennan e Maureen Johnson",
        serie: "Os Instrumentos Mortais • Editora Galera",
        sinopse: "Coletânea de contos sobre a vida e as aventuras do enigmático feiticeiro Magnus Bane ao longo dos séculos.",
        preco: 50.00,
        desconto: 10
    },
    {
        id: 2,
        nome: "Fate: A Saga Winx - O Caminho das Fadas",
        categoria: "Fantasia",
        autor: "Ava Corrigan",
        serie: "Fate: A Saga Winx • Editora Principis",
        sinopse: "Bloom descobre seus poderes de fogo e entra para Alfea, uma escola mágica no Outro Mundo.",
        preco: 40.00,
        desconto: 20
    },
    {
        id: 3,
        nome: "Fallen",
        categoria: "Romance",
        autor: "Lauren Kate",
        serie: "Série Fallen (Vol. 1) • Editora Galera",
        sinopse: "Luce é enviada para o reformatório Sword & Cross e sente uma conexão inexplicável com o misterioso Daniel.",
        preco: 45.00,
        desconto: 10
    },
    {
        id: 4,
        nome: "Os Instrumentos Mortais: Cidade dos Ossos",
        categoria: "Séries e Sagas",
        autor: "Cassandra Clare",
        serie: "Os Instrumentos Mortais (Vol. 1) • Editora Galera",
        sinopse: "Clary Fray descobre o mundo oculto dos Caçadores de Sombras após presenciar um crime invisível aos humanos.",
        preco: 60.00,
        desconto: 25
    },
    {
        id: 5,
        nome: "Fate: A Saga Winx - Acendendo a Chama",
        categoria: "Aventura",
        autor: "Sarah Rees Brennan",
        serie: "Fate: A Saga Winx • Editora Principis",
        sinopse: "Enquanto os Queimados ameaçam Alfea, Bloom e suas amigas precisam unir forças para dominar sua magia.",
        preco: 45.00,
        desconto: 0
    },
    {
        id: 6,
        nome: "Um Reino de Carne e Fogo",
        categoria: "Séries e Sagas",
        autor: "Jennifer L. Armentrout",
        serie: "Sangue e Cinzas (Vol. 2) • Editora Galera",
        sinopse: "Poppy enfrenta segredos, traições e uma guerra iminente após descobrir a verdadeira identidade de Hawke.",
        preco: 70.00,
        desconto: 15
    },
    {
        id: 7,
        nome: "De Sangue e Cinzas",
        categoria: "Romance",
        autor: "Jennifer L. Armentrout",
        serie: "Sangue e Cinzas (Vol. 1) • Editora Galera",
        sinopse: "Escolhida como a Donzela do reino, Poppy vive isolada até conhecer um guarda que desafia todas as regras.",
        preco: 65.00,
        desconto: 20
    }
];

let proximoId = 8;
let idEmEdicao = null;
let idParaExcluir = null;

const formProduto = document.getElementById("formProduto");
const containerFormulario = document.getElementById("containerFormulario");
const btnAlternarFormulario = document.getElementById("btnAlternarFormulario");
const tituloFormulario = document.getElementById("tituloFormulario");
const badgeModoEdicao = document.getElementById("badgeModoEdicao");

const campoNome = document.getElementById("campoNome");
const campoCategoria = document.getElementById("campoCategoria");
const campoAutor = document.getElementById("campoAutor");
const campoPreco = document.getElementById("campoPreco");
const campoDesconto = document.getElementById("campoDesconto");

const erroNome = document.getElementById("erroNome");
const erroCategoria = document.getElementById("erroCategoria");
const erroAutor = document.getElementById("erroAutor");
const erroPreco = document.getElementById("erroPreco");
const erroDesconto = document.getElementById("erroDesconto");

const btnSalvar = document.getElementById("btnSalvar");
const btnCancelarEdicao = document.getElementById("btnCancelarEdicao");

const campoBusca = document.getElementById("campoBusca");
const filtroCategoria = document.getElementById("filtroCategoria");
const listaProdutos = document.getElementById("listaProdutos");
const mensagemVazia = document.getElementById("mensagemVazia");

const contadorTotal = document.getElementById("contadorTotal");
const contadorExibidos = document.getElementById("contadorExibidos");
const contadorEspecifico = document.getElementById("contadorEspecifico");

const alertaGeral = document.getElementById("alertaGeral");
const modalExclusaoElemento = document.getElementById("modalExclusao");
const nomeProdutoExclusao = document.getElementById("nomeProdutoExclusao");
const btnConfirmarExclusao = document.getElementById("btnConfirmarExclusao");

const modalExclusao = (typeof bootstrap !== "undefined" && modalExclusaoElemento)
    ? new bootstrap.Modal(modalExclusaoElemento)
    : null;

function calcularPrecoFinal(preco, desconto) {
    return preco - (preco * desconto / 100);
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function mostrarAlerta(mensagem, tipo) {
    alertaGeral.textContent = mensagem;
    alertaGeral.className = "alert alert-" + tipo + " shadow-sm";
}

function ocultarAlerta() {
    alertaGeral.className = "alert d-none";
    alertaGeral.textContent = "";
}

function limparErros() {
    const campos = [campoNome, campoCategoria, campoAutor, campoPreco, campoDesconto];
    const erros = [erroNome, erroCategoria, erroAutor, erroPreco, erroDesconto];

    for (const campo of campos) {
        campo.classList.remove("is-invalid");
    }
    for (const erro of erros) {
        erro.textContent = "";
    }
}

function marcarErro(campo, elementoErro, mensagem) {
    campo.classList.add("is-invalid");
    elementoErro.textContent = mensagem;
}

function validarFormulario() {
    limparErros();
    let valido = true;

    const nome = campoNome.value.trim();
    const categoria = campoCategoria.value;
    const autor = campoAutor.value.trim();
    const precoTexto = campoPreco.value.trim();
    const descontoTexto = campoDesconto.value.trim();

    if (nome.length < 2) {
        marcarErro(campoNome, erroNome, "Informe o nome do livro com pelo menos 2 caracteres.");
        valido = false;
    }

    if (categoria === "") {
        marcarErro(campoCategoria, erroCategoria, "Selecione uma categoria válida.");
        valido = false;
    }

    if (autor.length < 2) {
        marcarErro(campoAutor, erroAutor, "Informe o autor com pelo menos 2 caracteres.");
        valido = false;
    }

    if (precoTexto === "") {
        marcarErro(campoPreco, erroPreco, "Informe o preço do livro.");
        valido = false;
    } else {
        const preco = Number(precoTexto);
        if (!Number.isFinite(preco) || preco < 0) {
            marcarErro(campoPreco, erroPreco, "O preço deve ser um número maior ou igual a zero.");
            valido = false;
        }
    }

    if (descontoTexto === "") {
        marcarErro(campoDesconto, erroDesconto, "Informe o desconto (0 a 100).");
        valido = false;
    } else {
        const desconto = Number(descontoTexto);
        if (!Number.isFinite(desconto) || desconto < 0 || desconto > 100) {
            marcarErro(campoDesconto, erroDesconto, "O desconto deve estar entre 0 e 100.");
            valido = false;
        }
    }

    return valido;
}

function atualizarContadores(quantidadeExibida) {
    contadorTotal.textContent = produtos.length;
    contadorExibidos.textContent = quantidadeExibida;

    let totalFantasia = 0;
    for (const item of produtos) {
        if (item.categoria === "Fantasia") {
            totalFantasia++;
        }
    }
    contadorEspecifico.textContent = totalFantasia;
}

function criarCardProduto(produto) {
    const coluna = document.createElement("div");
    coluna.className = "col";

    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm card-produto";

    const corpo = document.createElement("div");
    corpo.className = "card-body d-flex flex-column";

    const topo = document.createElement("div");
    topo.className = "d-flex justify-content-between align-items-start mb-2";

    const badgeCategoria = document.createElement("span");
    badgeCategoria.className = "badge bg-primary";
    badgeCategoria.textContent = produto.categoria;

    const badgeId = document.createElement("span");
    badgeId.className = "badge bg-light text-secondary border";
    badgeId.textContent = "ID #" + produto.id;

    topo.append(badgeCategoria, badgeId);

    const titulo = document.createElement("h3");
    titulo.className = "h5 card-title mb-1";
    titulo.textContent = produto.nome;

    const autor = document.createElement("p");
    autor.className = "card-text text-muted small fw-semibold mb-2";
    autor.textContent = "Autor: " + produto.autor;

    const serie = document.createElement("p");
    serie.className = "small text-secondary mb-2";
    serie.textContent = produto.serie || "Edição Padrão";

    const sinopse = document.createElement("p");
    sinopse.className = "card-text small text-body-secondary mb-3";
    sinopse.textContent = produto.sinopse || "Livro cadastrado no acervo da Livraria Capivara.";

    const areaPrecos = document.createElement("div");
    areaPrecos.className = "mt-auto pt-2 border-top";

    const linhaOriginal = document.createElement("div");
    linhaOriginal.className = "d-flex justify-content-between align-items-center";

    const precoOriginal = document.createElement("span");
    precoOriginal.className = "preco-antigo";
    precoOriginal.textContent = formatarMoeda(produto.preco);

    const badgeDesconto = document.createElement("span");
    badgeDesconto.className = "badge bg-success-subtle text-success border border-success-subtle";
    badgeDesconto.textContent = produto.desconto + "% OFF";

    linhaOriginal.append(precoOriginal, badgeDesconto);

    const precoFinal = document.createElement("div");
    precoFinal.className = "preco-final mt-1";
    precoFinal.textContent = formatarMoeda(calcularPrecoFinal(produto.preco, produto.desconto));

    areaPrecos.append(linhaOriginal, precoFinal);
    corpo.append(topo, titulo, autor, serie, sinopse, areaPrecos);

    const rodapeCard = document.createElement("div");
    rodapeCard.className = "card-footer bg-white d-flex gap-2";

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.className = "btn btn-sm btn-outline-success flex-fill";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", function () {
        iniciarEdicao(produto.id);
    });

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn btn-sm btn-outline-danger flex-fill";
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", function () {
        abrirModalExclusao(produto);
    });

    rodapeCard.append(btnEditar, btnExcluir);
    card.append(corpo, rodapeCard);
    coluna.append(card);

    return coluna;
}

function atualizarCatalogo() {
    const termoBusca = campoBusca.value.trim().toLowerCase();
    const categoriaSelecionada = filtroCategoria.value;

    const filtrados = produtos.filter(function (produto) {
        const correspondeNome = produto.nome.toLowerCase().includes(termoBusca);
        const correspondeCategoria = categoriaSelecionada === "" || produto.categoria === categoriaSelecionada;
        return correspondeNome && correspondeCategoria;
    });

    listaProdutos.innerHTML = "";

    for (const produto of filtrados) {
        const cardElemento = criarCardProduto(produto);
        listaProdutos.append(cardElemento);
    }

    if (filtrados.length === 0) {
        mensagemVazia.classList.remove("d-none");
    } else {
        mensagemVazia.classList.add("d-none");
    }

    atualizarContadores(filtrados.length);
}

function sairModoEdicao() {
    idEmEdicao = null;
    formProduto.reset();
    limparErros();
    tituloFormulario.textContent = "Cadastrar novo livro";
    badgeModoEdicao.classList.add("d-none");
    containerFormulario.classList.remove("card-em-edicao");
    btnSalvar.textContent = "Cadastrar produto";
    btnCancelarEdicao.classList.add("d-none");
}

function iniciarEdicao(id) {
    let produtoEncontrado = null;
    for (const item of produtos) {
        if (item.id === id) {
            produtoEncontrado = item;
            break;
        }
    }

    if (!produtoEncontrado) return;

    if (containerFormulario.classList.contains("d-none")) {
        containerFormulario.classList.remove("d-none");
        btnAlternarFormulario.textContent = "Ocultar formulário";
    }

    limparErros();
    ocultarAlerta();

    idEmEdicao = produtoEncontrado.id;
    campoNome.value = produtoEncontrado.nome;
    campoCategoria.value = produtoEncontrado.categoria;
    campoAutor.value = produtoEncontrado.autor;
    campoPreco.value = produtoEncontrado.preco;
    campoDesconto.value = produtoEncontrado.desconto;

    tituloFormulario.textContent = "Editando livro (ID #" + idEmEdicao + ")";
    badgeModoEdicao.classList.remove("d-none");
    containerFormulario.classList.add("card-em-edicao");
    btnSalvar.textContent = "Salvar alterações";
    btnCancelarEdicao.classList.remove("d-none");

    campoNome.focus();
}

formProduto.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validarFormulario()) {
        mostrarAlerta("Verifique os campos destacados antes de continuar.", "danger");
        return;
    }

    const dados = {
        nome: campoNome.value.trim(),
        categoria: campoCategoria.value,
        autor: campoAutor.value.trim(),
        preco: Number(campoPreco.value.trim()),
        desconto: Number(campoDesconto.value.trim())
    };

    if (idEmEdicao === null) {
        const novoProduto = {
            id: proximoId,
            nome: dados.nome,
            categoria: dados.categoria,
            autor: dados.autor,
            serie: "Novo lançamento • Livraria Capivara",
            sinopse: "Título adicionado manualmente ao catálogo.",
            preco: dados.preco,
            desconto: dados.desconto
        };
        proximoId++;
        produtos.push(novoProduto);

        formProduto.reset();
        limparErros();
        mostrarAlerta("Livro cadastrado com sucesso!", "success");
    } else {
        for (const item of produtos) {
            if (item.id === idEmEdicao) {
                item.nome = dados.nome;
                item.categoria = dados.categoria;
                item.autor = dados.autor;
                item.preco = dados.preco;
                item.desconto = dados.desconto;
                break;
            }
        }
        sairModoEdicao();
        mostrarAlerta("Alterações salvas com sucesso!", "success");
    }

    atualizarCatalogo();
    campoNome.focus();
});

btnCancelarEdicao.addEventListener("click", function () {
    sairModoEdicao();
    ocultarAlerta();
});

function abrirModalExclusao(produto) {
    idParaExcluir = produto.id;
    nomeProdutoExclusao.textContent = produto.nome + " (ID #" + produto.id + ")";
    if (modalExclusao) {
        modalExclusao.show();
    }
}

btnConfirmarExclusao.addEventListener("click", function () {
    if (idParaExcluir === null) return;

    produtos = produtos.filter(function (item) {
        return item.id !== idParaExcluir;
    });

    if (idEmEdicao === idParaExcluir) {
        sairModoEdicao();
    }

    idParaExcluir = null;
    if (modalExclusao) {
        modalExclusao.hide();
    }
    atualizarCatalogo();
    mostrarAlerta("Livro excluído do catálogo.", "warning");
});

btnAlternarFormulario.addEventListener("click", function () {
    containerFormulario.classList.toggle("d-none");
    if (containerFormulario.classList.contains("d-none")) {
        btnAlternarFormulario.textContent = "Mostrar formulário";
    } else {
        btnAlternarFormulario.textContent = "Ocultar formulário";
    }
});

campoBusca.addEventListener("input", atualizarCatalogo);
filtroCategoria.addEventListener("change", atualizarCatalogo);

atualizarCatalogo();
