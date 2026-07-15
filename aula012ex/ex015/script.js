function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fano = window.document.getElementById('txtano')
    var res = window.document.getElementById('res')
    if (fano.value.length == 0 || Number(fano.value) > ano){
        window.alert('[ERRO] Digite um ano menor que o atual, e tente novamente!')
    } else{ 
        var fsex = window.document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        img.style.display = 'block'
        img.style.margin = 'auto'
        if (fsex[0].checked){
            genero = 'Homem'
            if(idade >=0 && idade <10){
                //criança
                img.setAttribute('src', 'images/kid-men.jpg')
            } else if( idade < 21){
                //jovem
                img.setAttribute('src', 'images/teen-men.jpg')
            } else if(idade <50){
                //adulto
                img.setAttribute('src', 'images/adult-men.jpg')
            } else{
                //idoso
                img.setAttribute('src', 'images/elderly-men.jpg')
            }
        } else if (fsex[1].checked){
            genero = 'Mulher'
            if(idade >=0 && idade <10){
                //criança
                img.setAttribute('src', 'images/kid-woman.jpg')
            } else if( idade < 21){
                //jovem
                img.setAttribute('src', 'images/teen-woman.jpg')
            } else if(idade <50){
                //adulto
                img.setAttribute('src', 'images/adult-woman.jpg')
            } else{
                //idoso
                img.setAttribute('src', 'images/elderly-woman.jpg')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}