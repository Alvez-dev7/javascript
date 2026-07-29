function tabuada(){
    let num = document.getElementById('txtn')
    let tab = document.getElementById('seltab')
    if (num.value.length === 0){
        window.alert('[ERRO] Por favor, digite um numero para a geração da tabuada')
        return
    } else{
        let n = Number(num.value)
        let c = 1
        tab.innerHTML = ''
        for (c; c <= 10; c++){
            let item = document.createElement('option')
            item.text = `${n} X ${c} = ${n * c}`
            item.value = `tab${c}`
            tab.appendChild(item)
        }


    }
    
}