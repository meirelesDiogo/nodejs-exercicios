// Proposta: Gerenciador de Biblioteca Comunitária
// Sistema simples para controlar o acervo de livros e os empréstimos de leitores

const prompt = require("prompt-sync")(); // biblioteca pra usar o prompt

let livros = [
  {
    id: 1,
    titulo: "Jurassic Park",
    autor: "Michael Crichton",
    categoria: "ficção",
    copias: 2,
  },
  {
    id: 2,
    titulo: "O mundo Perdido",
    autor: "Michael Crichton",
    categoria: "ficção",
    copias: 4,
  },
  {
    id: 3,
    titulo: "Sapiens",
    autor: "Yuval Noah Harari",
    categoria: "historia",
    copias: 0,
  },
  {
    id: 4,
    titulo: "1984",
    autor: "George Orwell",
    categoria: "ficcao",
    copias: 4,
  },
  {
    id: 5,
    titulo: "Entendendo Algoritmos",
    autor: "Aditya Bhargava",
    categoria: "tecnologia",
    copias: 1,
  },
  {
    id: 6,
    titulo: "Dom Casmurro",
    autor: "Machado De Assis",
    categoria: "romance",
    copias: 1,
  },
  {
    id: 7,
    titulo: "O Senhor dos Anéis: A Sociedade do Anel",
    autor: "J. R. R. Tolkien",
    categoria: "fantasia",
    copias: 6,
  },
  {
    id: 8,
    titulo: "O Iluminado",
    autor: "Stephen King",
    categoria: "Terror",
    copias: 4,
  },
  {
    id: 9,
    titulo: "Cem Anos de Solidão",
    autor: "Gabriel García Márquez",
    categoria: "Realismo Mágico",
    copias: 9,
  },
  {
    id: 10,
    titulo: "Sapiens: Uma Breve História da Humanidade",
    autor: "Yuval Noah Harari",
    categoria: "Não Ficção / História",
    copias: 12,
  },
  {
    id: 11,
    titulo: "O Diário de Anne Frank",
    autor: "Anne Frank",
    categoria: "Biografia / Memórias",
    copias: 7,
  },
  {
    id: 12,
    titulo: "Hábitos Atômicos",
    autor: "James Clear",
    categoria: "Desenvolvimento Pessoal",
    copias: 15,
  },
  {
    id: 13,
    titulo: "A Hora da Estrela",
    autor: "Clarice Lispector",
    categoria: "Romance Modernista",
    copias: 0,
  },
  {
    id: 14,
    titulo: "O Código Da Vinci",
    autor: "Dan Brown",
    categoria: "Mistério / Aventura",
    copias: 8,
  },
  {
    id: 15,
    titulo: "O Pequeno Príncipe",
    autor: "Antoine de Saint-Exupéry",
    categoria: "Fábula / Infantojuvenil",
    copias: 11,
  },
];

let usuarios = [
  {
    matricula: 2534,
    nome: "Leticia Silva",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 7357,
    nome: "Ana Clara dos Santos",
    status: "bloqueado",
    livrosEmprestados: [],
  },
  {
    matricula: 9347,
    nome: "José Carlos Junior",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 1042,
    nome: "Mariana Oliveira",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 3891,
    nome: "Lucas Mendes",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 4512,
    nome: "Beatriz Costa",
    status: "bloqueado",
    livrosEmprestados: [],
  },
  {
    matricula: 5678,
    nome: "Gabriel Almeida",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 6129,
    nome: "Fernanda Lima",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 7890,
    nome: "Rafael Souza",
    status: "bloqueado",
    livrosEmprestados: [],
  },
  {
    matricula: 8234,
    nome: "Camila Pereira",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 8901,
    nome: "Thiago Rodrigues",
    status: "ativo",
    livrosEmprestados: [],
  },
  {
    matricula: 9456,
    nome: "Juliana Martins",
    status: "bloqueado",
    livrosEmprestados: [],
  },
  {
    matricula: 9912,
    nome: "Pedro Henrique Rocha",
    status: "ativo",
    livrosEmprestados: [],
  },
];



function inicio() { // Funcao pro Inicio
console.log("")
console.log("")
  console.log("Bem Vindo Ao Acervo De livros Da Biblioteca");
  console.log("Digite: 1.Ver os livros Por categoria ")
  console.log("2.Emprestimo de livros")
  console.log("3.Cadastro De Usuario")
  console.log("4.Doação de Livros pra biblioteca")
  console.log("5.Devolver Livros")
  console.log("6.Sair")
  let opcao = Number(prompt("=>"))

    if(opcao ===1){
      receberCategoria(livros)
    }
    else if(opcao ===2){

      emprestimo(livros)

    }
    else if(opcao ===3){
      cadastrarUsuario(usuarios)
    }
    else if(opcao===4){
      doacao()
    }
    else if(opcao===5){
      DevolverLivro()
    }
    else if(opcao===6){

    }
    else {
      console.log("Opção digitada não encontrada ")
    }

}


function receberCategoria(livros) {//Funcao pra pegar uma categoria e retornar os livros dessa categoria que ainda tenha ao menos 1 copia
  console.log("Digite a categoria do livro:");
  let categoriaDigitada = prompt("=> ").toLowerCase(); // toLowerCase é pra deixar tudo em minusculo

  //usa o filter pra pegar todos q tenham o requisito

  let livrosEncontrados = livros.filter(
    (livro) => livro.categoria === categoriaDigitada && livro.copias > 0,
  );

  if (livrosEncontrados.length === 0) {
    //  length serve pra ver se tem algo dentro do array ou n
    console.clear()
    console.log("Não Achamos nenhum Livro nessa Categoria: ");
    console.log("Voce ira voltar ao inicio");
    console.log();
    inicio();
  } else {
    console.log("Os livros encontrados foram: ");
    console.log(livrosEncontrados);
    console.log("Caso queira Emprestimo de Livro Digite: EMPRESTIMO ")
    console.log("Voltar ao Inicio, digite INICIO")
    let option = prompt("=>").toLowerCase()

    if(option ==="emprestimo"){
emprestimo(livros)
    }
    else if(option ==="inicio"){
inicio()
    }
    else{
      console.clear()
      console.log("Nao Encontrado. Voce sera redirecionado")
      return inicio()
    }

  }
}

function emprestimo(livros){   // Funcao pra emprestimo de livros
console.clear()
  console.log("Emprestimo de Livros")
  console.log("Temos esses livros no nosso Acervo:")

  let NomesLivro = livros.filter((livro)=> livro.copias!==0)  // pega no filtro todos q tenham copia disponivel
  
  let LivrosDisponivel = NomesLivro.map((nome)=> nome.titulo) // o map percorre todos os livros e retorna o titulo deles

  for(let i=0;i<LivrosDisponivel.length;i++){ //laco repeticao
    console.log(i,"=>",LivrosDisponivel[i])

  }

  console.log("")
  console.log("Digite o Id do Livro que Deseja")
  let numero = Number(prompt("=>")) 

  console.log("----",LivrosDisponivel[numero],"----")
console.log("")
console.log("Digite o seu nome de usuario")
let usuario = prompt("=>").toLowerCase()

let UsuarioEncontrado = usuarios.find((user)=> user.nome.toLowerCase()===usuario)

if(!UsuarioEncontrado){
  console.clear()
  console.log("Usuario Nao Encontrado")
  console.log("")
  return inicio()
}

let Nomee= UsuarioEncontrado.nome.charAt(0).toUpperCase() + UsuarioEncontrado.nome.slice(1)
console.log("Usuario Encontrado: ",Nomee) 
console.log("Status da conta: ",UsuarioEncontrado.status)

if(UsuarioEncontrado.status ==="ativo"){
  console.log("O livro: ",LivrosDisponivel[numero]," foi emprestado.")
  console.log("Agredecemos a preferencia...")
  console.log("")
  console.log("")


  // Limite 3 livros emprestados
   if (UsuarioEncontrado.livrosEmprestados.length >= 3) {
    console.log(`Limite atingido! ${UsuarioEncontrado.nome} já possui 3 livros emprestados.`);
    console.log("Devolva um livro antes de pegar outro.\n");
    return inicio();
  }
  
  
  let UpdateUsuario  = {...UsuarioEncontrado,livrosEmprestados: [LivrosDisponivel[numero]]}

  usuarios = usuarios.filter((user) => user !== UsuarioEncontrado);      //atualiza o array cm todos menos o do usuario 

  usuarios.push(UpdateUsuario)
  return inicio()
  
}

if(UsuarioEncontrado.status ==="bloqueado"){  // verifica se o usuario ta bloqueado
  console.log("Não é permitido Fazer Empréstimo com Contas Bloqueadas")
  return inicio()
}

}

function cadastrarUsuario(usuarios){           // Funcao pra cadastrar um usuario
  let nomeUsuario = prompt("Digite seu nome: ")
  nomeUsuario.charAt(0).toUpperCase() + nomeUsuario.slice(1)     // Isso deixa a primeira Letra Maiuscula

  const matricula = Math.floor(1000 + Math.random() * 9000);  // Gera um Numero aleatorio de 4 digitos

  if(nomeUsuario ===""){
    console.log("Nome vazio")
    return inicio()
  }


  let ModeloUsuario = {matricula: Number(matricula),nome: nomeUsuario.toLowerCase(),status:"ativo",livrosEmprestados:[]}  // cria um modelo pro usuario se encaixar no array
  
  usuarios.push(ModeloUsuario)      //manda pro array usuarios                 


  console.log("Usuario Cadastrado com Sucesso ")
  console.log("Você sera redirecionado ao inicio...")
  console.log("")
  console.log("")
  return inicio()
}

function doacao(){      // Funcao pra doacao de livros pra biblioteca
console.clear()
console.log("")

  console.log("Doação De livros ")
  let nomeLivro = prompt("Digite o nome do Livro: ")
  let qtd = prompt("Digite quantas unidades desse livro irá doar: ")
  if(qtd === Number(0)){
    console.log("Não dá para Doar 0 Copias")
    return inicio()
  }
  let autor= prompt("Digite o autor desse livro: ")
  let categoria = prompt("Digite a categoria desse livro: ")
  
  let idLivros = livros.map((livro)=> livro.id)
  let maiorId = Math.max(...idLivros);      // Pega o array de id e pega o maior
  let IdFinal = Number(maiorId+1)

  let ModeloLivro = {id:IdFinal,titulo: nomeLivro,autor:autor,categoria:categoria,copias:qtd}

  livros.push(ModeloLivro)
  console.log("Seu livro foi doado")
  return inicio()

}

function DevolverLivro(){ // funcao pra devolver livros emprestados

 let nomeUser = prompt("Digite Seu nome: ")
 let users = usuarios.find((nomes)=> nomes.nome.toLowerCase()=== nomeUser)


 if(!users){
  console.clear()
  console.log("Nome de Usuario não Encontrado")
  console.log("")
  return inicio()
 }

  console.log("Boas vindas ",users.nome)

  if(!users.livrosEmprestados.lenght){    // verifica se tem livro pra devolver

      console.log("Você não possui livros emprestados no momento.");

    return inicio();
    
  }
 

  console.log("Seus Livros Emprestados")

  for(let i =0;i<users.livrosEmprestados.length;i++){
    console.log(i+1, "=> ", users.livrosEmprestados[i])
  }
  console.log("")

  let codigo = Number(prompt("Digite o Codigo do Livro que quer devolver: "))
  let opcao = codigo -1

  if(opcao >3){
    console.log("opcao invalida")
    return inicio()
  }


 let tituloDevolvido = users.livrosEmprestados.splice(opcao, 1)[0];
let livroNoAcervo = livros.find((livro) => livro.titulo === tituloDevolvido);

  if (livroNoAcervo) {
    livroNoAcervo.copias += 1;
  }

  console.log(`O livro "${tituloDevolvido}" foi devolvido com sucesso!\n`);

console.log(tituloDevolvido)

  return inicio();
  
  

}


inicio() // vai chamar a opcao de inicio
