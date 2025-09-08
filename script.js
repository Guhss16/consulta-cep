
async function consultaCEP() {

    const cep = document.getElementById("cepInput").value;
    const resultado = document.getElementById("resultado");

    if (!/^\d{8}$/.test(cep)) {
    resultado.innerHTML = ("CEP inválido. Digite exatamente 8 números e sem hífen")
    return
    }


    fetch("https://cep.awesomeapi.com.br/json/" + cep).then(function(response){
        if (!response.ok) {
            throw new Error("CEP não encontrado.");
          }
          return response.json();
    }).then(function(data){
        resultado.innerHTML = 
        "<strong>Endereço: </strong>" + data.address + "<br>" + 
        "<strong>Estado: </strong>" + data.state + "<br>" + 
        "<strong>Cidade: </strong>" + data.city + "<br>" + 
        "<strong>Bairro: </strong>" + data.district + "<br>" + 
        "<strong>DDD: </strong>" + data.ddd
    }).catch(function(error){
        resultado.innerHTML = "Erro: " + error.message;
        
    });

}

