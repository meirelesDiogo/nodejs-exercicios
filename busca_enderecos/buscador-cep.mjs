import fs from 'node:fs/promises';

async function consultarCep(cep) {
    
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
        throw new Error(`CEP ${cep}: formato inválido (HTTP ${resposta.status})`);
    }

    const dados = await resposta.json();

    if (dados.erro) {
        throw new Error(`CEP ${cep}: não encontrado na base`);
    }

    return {
        cep: dados.cep,
        rua: dados.logradouro,
        bairro: dados.bairro,
        cidade: dados.localidade,
        uf: dados.uf
    };
}

async function processarLote(listaDeCeps){   // funcao assincrona pra processar a lista de ceps

    const validos = [];
    const erros = [];

    const tarefas = listaDeCeps.map(async (cep)=>{
        try{
            const endereco = await consultarCep(cep)
            validos.push(endereco)
        }
        catch(error){
            erros.push(error.message)
        }
    })

 // O Promise.all pausa aqui até TODAS as tarefas da lista terminarem
    await Promise.all(tarefas);

    // Escrevendo os validos no arquivo Enderecos.json
    await fs.writeFile('enderecos.json', JSON.stringify(validos, null, 2));

    // Escrevendo os erros no arquivo erros.log
        await fs.writeFile('erros.log', erros.join('\n'));



}

const cepsParaBuscar = [
    '30140071', // Válido (Belo Horizonte)
    '01001000', // Válido (São Paulo)
    '99999999', // Inexistente (cai no dados.erro)
    '123',      // Formato inválido (cai no !resposta.ok)
    '20040002'  // Válido (Rio de Janeiro)
];

await processarLote(cepsParaBuscar);