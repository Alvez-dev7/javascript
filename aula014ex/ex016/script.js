function contar(){
    var txtinicio = window.document.getElementById('txtinicio')
    var txtfim = window.document.getElementById('txtfim')
    var txtpasso = window.document.getElementById('txtpasso')
    var saida = window.document.getElementById('saida')

    if (txtinicio.value.length === 0 || txtpasso.value.length === 0 || txtfim.value.length === 0 ){
        saida.innerHTML = 'Impossivel contar!! Preencha todos os campos'
        return
    }

    saida.innerHTML = 'Contando: <br>'
    var i = Number(txtinicio.value)
    var f = Number(txtfim.value)
    var p = Number(txtpasso.value)
    
    if (p <= 0){
        window.alert('Passo inválido! Considerando passo = 1')
        p = 1
    }
    
    if (i < f){
        for (var c = i; c <= f; c += p)
        {
            saida.innerHTML += ` 👉 ${c}  `
        }
        saida.innerHTML += '🏁'        
    } else{
        for(c = i; c>= f; c-= p){
            saida.innerHTML += `👉 ${c}`
        }

        saida.innerHTML += '🏁'

    }

}