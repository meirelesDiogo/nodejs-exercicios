// Simulador de Saque bancario

function sacarDinheiro(valor){
    
    return new Promise((resolve,reject)=> {
        setTimeout(()=>{
            
            const saldo = Number(500)

            if(valor <=0){
                reject(new Error("Valor Invalido para Saque"))
            }
            else if(valor> saldo){
                reject(new Error("Saldo Insuficiente."))
            }
            else{
                resolve(`Saque de R$ ${valor} realizado! Saldo Restante: R$ ${saldo-valor}`)
            }

        },1500)
    })


}

async function caixaEletronico(valor){
    console.log("Processando solicitação...")
    try{
        const mensagem = await sacarDinheiro(valor)
        console.log(mensagem)
    }
    catch(error){
        console.log("Erro na operação:" + error.message)
    }
    finally{
        console.log("Operação encerrada.\n")
    }
}

// Chame os testes no final do arquivo:
async function iniciar() {
    await caixaEletronico(200);
    await caixaEletronico(800);
    await caixaEletronico(-50);
}

iniciar();