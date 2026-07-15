function carregar(){

    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora = data.getHours()
    var hora = 13
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora <12){
        img.src = 'images/foto-manha.jpg'
        document.body.style.backgroundColor ='#3c5015'
    }else if (hora >= 12 && hora <18){
        img.src = 'images/foto-tarde.jpg'
        document.body.style.backgroundColor ='#7c6150'
    }else{
        img.src = 'images/foto-noite.jpg'
        document.body.style.backgroundColor ='#030346d4'
    }
}

//tarde= 7c6150
//noite=
//manha=3c5015
