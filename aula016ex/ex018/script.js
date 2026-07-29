
let lista = []

function adicionar(){
    let tnum = window.document.getElementById('txtnum')
    var quadro = window.document.getElementById('quadro')
    res.innerHTML = ''
    if(tnum.value.length === 0){
        window.alert('Caixa vazia!! Digite algo na caixa para poder continuar')
    } 
    else if(tnum.value <= 0 || tnum.value > 100){
        window.alert('Digite um numero entre 1 e 100 para efetuar a análise')
    }else{
    let n = Number(tnum.value)
        let item = document.createElement('option')
        item.text = `valor ${n} adicionado`
        lista.push(n)
        quadro.appendChild(item)
    }
    tnum.value = ''
    tnum.focus()
}

function finalizar(){
    if (lista.length === 0) {
        window.alert('Adicione valores antes de finalizar!')
        return
    } else{
    let qtdnum = lista.length
    
    let res = window.document.getElementById('res')
    let max = Math.max(...lista) 
    let min = Math.min(...lista)
    let soma = 0
    for (let i of lista){
        soma += i
    }
    let media = (soma/qtdnum).toFixed(2)

    res.innerHTML += `Ao todo, temos ${qtdnum} elementos cadastrados. <br>`
    res.innerHTML += `O maior valor informado foi ${max} <br>`
    res.innerHTML +=`O menor valor informado foi ${min}<br>`
    res.innerHTML += `Somando todos os valores, temos ${soma}`
    res.innerHTML += `A média dos valores digitados é igual a ${media}`
    }
}

