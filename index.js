let des = document.getElementById('des').getContext('2d')
// console.log(des)


const carro = new Carro(225, 600, 50, 50, 'darkblue')
const carro2 = new Carro2(50, -100, 50, 50, 'white')
const carro3 = new Carro2(120, -130, 50, 50, 'blue')
const carro4 = new Carro2(220, -150, 50, 50, 'white')
const carro5 = new Carro2(300, -180, 50, 50, 'white')


document.addEventListener('keydown', (e)=>{
    // console.log(e)
    if(e.key === 'a'){
        carro.dir -=5
        console.log(carro.dir)
    }
    else if(e.key === 'd'){
        carro.dir += 5
        console.log(carro.dir)
    }
})

// document.addEventListener('keyup', (e)=>{
//    console.log(e)
//})


function desenha(){
    carro.des_ret()
    carro2.des_ret()
    carro3.des_ret()
    carro4.des_ret()
    carro5.des_ret()
}

function atualiza(){
    carro.mov_car()
    carro2.mov_car()
    carro3.mov_car()
    carro4.mov_car()
    carro5.mov_car()
    

}

function main(){
    des.clearRect(0,0,500,700)
    desenha()
    atualiza()
    // função recursiva do canvas para renderizar a tela    requestAnimationFrame(main)
}

// 16 ms que equivale aproximadamente 60 FPS - frames (quadros) por segundo
 setInterval(main, 20)
