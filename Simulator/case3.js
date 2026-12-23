let nan = 1
//let timer = 0
mousey = 0
let changetension = false
let changedamping = false
let doty = []
let nowdot = -1
let still = false
let space = 5
function start() {
    func2 = 0
    tension = 80
    density = 0.02
    v = (Math.sqrt(tension/density))
    L = 270
    beedsnumber = 60//(L/500)*250
    radius = (L/beedsnumber)/2
    modos = beedsnumber/4.3 
    ans = []
    bns = []
    beeds = []
    t = 0
    timer = 0
    yinitial = 80 // espaçamento vertical
    xinitial = 15 // espaçamento horizontal
    pi = Math.PI
    dot = -1
    gamma = -0
    mousedown = false
    //Math.exp(gamma*t) //f()
    c = document.getElementById('canvas').getContext('2d')
    canv = document.getElementById('canvas')
    cHeight = canv.offsetHeight

    for (n = 0; n < beedsnumber; n++) {
        if (0 == 0) {
      object = {xinf: n*radius*2, xcenter: n*radius*2 + radius, xsup: n*radius*2 + 2*radius, y: 0,ycenter: yinitial, yinf: yinitial - radius,ysup: yinitial + radius,  velocity: 0}
      beeds.push(object)
        }else{
            object = {xinf: n*radius*2, xcenter: n*radius*2 + radius, xsup: n*radius*2 + 2*radius, y: 0, velocity: 0}
      beeds.push(object)
        }
    }


    //an = 2/(w*L)*Integral(velocity.sen(n*pi*x/L).dx)
    //bn = (2/L)*Integral(y.sen(n*pi*x/L).dx)
    
    update()
    

    function update() {
        //document.getElementById('par4').innerText = ''
         ans = []
         bns = []
     for (na = 1; na <= modos; na++) {
        n = 2*na - 1
        casedamping = 1
        switch ((((2*n - 1)*pi*v)/2*L)**2 - gamma**2 > 0) {
            case true:
                w = ((((2*n - 1)*pi*v)/2*L)**2 - gamma**2)**(1/2)
                casedamping = 1
                break
            case false:
                w = (gamma**2 - (((2*n - 1)*pi*v)/2*L)**2)**(1/2) 
                casedamping = 3
                break
        }
       
        casedamping = 1
         if (this.casedamping == 1) {
                an = -(2/L)*this.beeds[0].velocity*(((2*L)/((2*n - 1)*pi)))
                bn = -(2/L)*this.beeds[0].y*(((2*L)/((2*n - 1)*pi)))
        }else if (this.casedamping == 3) {
                //bn = -(this.beeds[0].y)/(n*pi) + (this.beeds[0].velocity)/(n*pi*w) + (this.beeds[0].y*gamma)/(n*pi*w)
                //an = -(this.beeds[0].y)/(n*pi) - (this.beeds[0].velocity)/(n*pi*w) - (this.beeds[0].y*gamma)/(n*pi*w)
                bn += (1/L)*(-this.beeds[0].y + (this.beeds[0].velocity)/w + (this.beeds[0].y*gamma)/w)*(((2*L)/((2*n - 1)*pi)))
                an += (1/L)*(-this.beeds[0].y - (this.beeds[0].velocity)/w - (this.beeds[0].y*gamma)/w)*(((2*L)/((2*n - 1)*pi)))
        }

        for (beed in beeds) {
            y = beeds[beed].y
            velocity = beeds[beed].velocity
            xf = beeds[beed].xsup // limite superior
            xi = beeds[beed].xinf // limite inferior
            if (casedamping == 1) {
                an += (2/L)*velocity*(-(2*L/((2*n - 1)*pi))*(cos(((2*n - 1)*pi*xf)/(2*L)) - cos(((2*n - 1)*pi*xi)/(2*L))))
                bn += (2/L)*y*(-(2*L/((2*n - 1)*pi))*(cos(((2*n - 1)*pi*xf)/(2*L)) - cos(((2*n - 1)*pi*xi)/(2*L))))
            }else if (casedamping == 3) {
                an += (((1 / L)*y - 1/(w * L)*velocity + (gamma/(w * L)) * y))*(-(2*L/((2*n - 1)*pi))*(cos(((2*n - 1)*pi*xf)/(2*L)) - cos(((2*n - 1)*pi*xi)/(2*L))))
                bn += (((1 / L)*y + 1/(w * L)*velocity - (gamma/(L * w)) * y))*(-(2*L/((2*n - 1)*pi))*(cos(((2*n - 1)*pi*xf)/(2*L)) - cos(((2*n - 1)*pi*xi)/(2*L))))
            }
        }
        if (casedamping == 1 || casedamping == 2) {
         ans.push((an - gamma*bn)/w)
        }else{
         ans.push(an)
        }
        //document.getElementById('par4').innerText += Math.round(an) + ', '
        bns.push(bn)
        if (n == 1) {
            //this.document.getElementById('par1').innerText = an + ' ' + bn
        }
     }
    }
    
    //animate()
    
    // determinar y + pinning condition + drawWave
    setInterval( () => {


        if (doty.length == 0) {
                doty.push(mousey)
            }else if (doty[doty.length - 1] != mousey) {
                doty = [mousey]
            }else {
                doty.push(mousey)
            }

         if ((mousedown == true && dot != -1)) {
            if (doty.length == 1) {
            //console.log('doty',doty.length)
            if (dot != -1) {
            beeds[dot].y = mousey - yinitial
            }
            //tension += 0.1
            gamma = Number(document.getElementById('damping').value)*-1
            v = (Math.sqrt(tension/density))
            timer = 0
            t = 0
            update()
            changetension = false
            changedamping = false
        }
        }

         if (changetension == true || changedamping == true) {
            //console.log('doty',doty.length)
            if (dot != -1) {
            beeds[dot].y = mousey - yinitial
            }
            //tension += 0.1
            gamma = Number(document.getElementById('damping').value)*-1
            v = (Math.sqrt(tension/density))
            timer = 0
            t = 0
            update()
            changetension = false
            changedamping = false
        }


        this.document.getElementById('par1').innerText = 'wn: ' + (pi * v)/L 
        this.document.getElementById('par2').innerText = ' gamma: ' + gamma
        this.document.getElementById('par3').innerText = ' caso: ' + casedamping

        t += 0.018
        //c.clearRect(0, 0, 300, 150)
        for (beed in beeds) {
        x = beeds[beed].xcenter

        // calculando posições das contas
        
      // if (beed != dot) { 
      //document.getElementById('par1').innerText = 
      //document.getElementById('par2').innerText = 'timer: ' + timer
      document.getElementById('par3').innerText = 't: ' + t + ' tension: ' + tension
      
            if (beed != 0) {
            this.beeds[beed].y = this.beeds[0].y
            this.beeds[beed].velocity = this.beeds[0].velocity
            for (na = 1; na <= modos; na++) {
            n = 2*na - 1

            switch (((((2*n - 1)*pi*v)/(2*L))**2 - gamma**2 > 0)) {
            case true:
                wn = (((((2*n - 1)*pi*v)/(2*L))**2 - gamma**2))**(1/2)
                casedamping = 1
                break
            case false:
                wn = (gamma**2 - (((2*n - 1)*pi*v)/(2*L))**2)**(1/2) 
                casedamping = 3
                break
        }
       
            if (casedamping == 1) {
                beeds[beed].y += f()*sen(((2*n - 1)*pi)/(2*L))*(ans[n - 1]*sen(wn*t) + bns[n - 1]*cos(wn*t))
                beeds[beed].velocity += f()*wn*sen(((2*n - 1)*pi)/(2*L))*(ans[n - 1]*cos(wn*t) - bns[n - 1]*sen(wn*t)) +  gamma*f()*sen(((2*n - 1)*pi)/(2*L))*(ans[n - 1]*sen(wn*t) + bns[n - 1]*cos(wn*t))

            }else if (casedamping == 3) {
                 beeds[beed].y += (bns[n - 1] * Math.exp((gamma + wn) * t) + ans[n - 1] * Math.exp((gamma - wn) * t)) * sen(((2*n - 1)*pi)/(2*L))
                 beeds[beed].velocity += ((gamma + wn) * bns[n - 1] * Math.exp((gamma + wn) * t) + (gamma - wn) * ans[n - 1] * Math.exp((gamma - wn) * t)) * sen(((2*n - 1)*pi)/(2*L))
            }
       
        }
    }

        beeds[beed].ycenter = yinitial + beeds[beed].y
        beeds[beed].yinf = yinitial + beeds[beed].y - radius
        beeds[beed].ysup = yinitial + beeds[beed].y + radius

    }

    //document.getElementById('par1').innerText =  'dot: ' + dot
    //document.getElementById('par2').innerText =  'mousedown: ' + mousedown


    timer += 0.01

    drawWave()
    // pinning condition
    
    /*
     if (mousedown == true && dot != -1) {
        if (still == false || nowdot != dot) {
            doty = []
            if (func2 != 0) {
            //console.log('quebrou')
            }
            func2 = 0
            still = true
            nowdot = dot
            //console.log('true',nowdot)
            for (ys in doty) {
                //console.log(ys,doty[ys])
            }
        }
        doty.push(mousey)
        //for (ys in doty) {
                //console.log(doty)
            //}
        if (doty.length > 1) {
            //console.log('revolted',doty[doty.length - 1], doty[doty.length - 2])
            if (doty[doty.length - 1]!= doty[doty.length - 2]) {
                //console.log('clear')
                doty = []
                if (func2 != 0) {
                //console.log('quebrou')
                }
                func2 = 0
            }
        }

        if (doty.length == 30) {
            //console.log('muito tempo parado ',dot)
            b = Number(dot) + 1//beedsnumber - dot
            func = new makeWave2(tension,0.02,b*radius*2,b,b/4.3,80,15) // + Number(dot)*radius*2)

            b2 = beedsnumber - dot
            func2 = new makeWave(tension,0.02,b2*radius*2,b2,b2/4.3,80,15 + Number(dot)*radius*2)
        }

        drawWave()
        if (func2 != 0) {
           // func2.draw()
           // func.draw()
        }
    }else{
        doty = []
        if (still == true) {
            if (func2 != 0) {
        console.log('quebrou')
            }
        func2 = 0
        still = false
        }
        drawWave()
    }
    */
    
    
},5)

// chamar update da onda
/*
    setInterval(() => {
        if ((mousedown == true && dot != -1) || changetension == true || changedamping == true) {
            if (dot != -1) {
            beeds[dot].y = mousey - yinitial
            }
            //tension += 0.1
            gamma = Number(document.getElementById('damping').value)*-1
            v = (Math.sqrt(tension/density))
            timer = 0
            t = 0
            update()
            changetension = false
            changedamping = false
        }
        //this.document.getElementById('par2').innerText = mousedown
    }, 0)
    */

    // desenhar onda
   function drawWave() {
    c.clearRect(0, 0, 300, 150)
    for (beed in beeds){
        c.beginPath()
        x = beeds[beed].xcenter
        if (func2 == 0){ // beed < Number(dot)) {
        c.arc(x + xinitial,beeds[beed].y + yinitial,radius,0,2*pi) 
        }else if (beed > Number(dot)){
            //console.log('func2',func2) //.beeds[beed - dot].y)
            c.arc(x + xinitial,func2.beeds[beed - dot].y + yinitial,radius,0,2*pi) 
            beeds[beed].y = func2.beeds[beed - dot].y
        }else{
            c.arc(x + xinitial,func.beeds[dot - beed].y + yinitial,radius,0,2*pi) 
            beeds[beed].y = func.beeds[dot - beed].y
        }
        if (beed != dot) {
            c.fillStyle = 'red'
        }else{
            c.fillStyle = 'blue'
        }
        c.fill()
        c.lineWidth = '0.6'
        c.stroke()
        c.closePath()

        c.beginPath()
            c.lineWidth = '4.4'
            c.moveTo(0,5)
            c.lineTo(100,45)
            c.stroke() 
    }

            c.beginPath()
            c.lineWidth = '4.4'
            c.strokeStyle = 'black'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space,yinitial)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space,yinitial + 45)
            c.stroke() 

            c.beginPath()
            c.lineWidth = '3'
            c.strokeStyle = '#B5B6B9'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space,yinitial)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space,yinitial + 45)
            c.stroke()

            c.beginPath()
            c.lineWidth = '11'
            c.strokeStyle = 'black'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 1.5,yinitial - 14)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 1.5,yinitial - 4)
            c.stroke()

            c.beginPath()
            c.lineWidth = '2.6'
            c.strokeStyle = 'black'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 9,yinitial - 3.6)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space - 5.6,yinitial - 3.6)
            c.stroke()

            c.beginPath()
            c.strokeStyle = 'black'
            c.lineWidth = '8'
            c.arc(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 6.6,yinitial + 1,15,3*Math.PI/2 - 0.6,2*Math.PI)
            c.stroke()


            c.beginPath()
            c.lineWidth = '8.2'
            c.strokeStyle = 'black'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 21.6,yinitial + 20)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 21.6,yinitial - 2)
            c.stroke()

            c.beginPath()
            c.strokeStyle = 'black'
            c.lineWidth = '8'
            c.arc(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 6.6,yinitial + 18,15,0,Math.PI/2 + 0.5)
            c.stroke()

            c.beginPath()
            c.lineWidth = '11'
            c.strokeStyle = 'black'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 0.5,yinitial + 26)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 0.5,yinitial + 35)
            c.stroke()

            c.beginPath()
            c.lineWidth = '4'
            c.strokeStyle = 'black'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space - 12.5,yinitial + 45)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 12.5,yinitial + 45)
            c.stroke()

            c.beginPath()
            c.lineWidth = '3'
            c.strokeStyle = '#B5B6B9'
            c.moveTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space - 12,yinitial + 45)
            c.lineTo(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space + 12,yinitial + 45)
            c.stroke()

            // draw last ball 
            c.beginPath()
            c.lineWidth = '0.8'
            c.strokeStyle = 'black'
            c.arc(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space,yinitial,radius,0,2*Math.PI)
            c.fillStyle = 'red'
            c.fill()
            c.stroke()

            c.beginPath()
            c.arc(2*radius*(beedsnumber/3 - 1) + radius + 2*radius*(beedsnumber/3) + space - 1,yinitial - 1.2,radius/3,0,2*Math.PI)
            c.fillStyle = 'white'
            c.fill()
}

}



window.addEventListener('mousemove', function (event) {

 cWidth = Number(this.document.getElementById('canvas').offsetWidth) // pega comprimento do canvas
 bodyWidth = Number(this.document.body.offsetWidth) // pega comprimento do body do documento
 alt = ((event.y)/cHeight)*150 // alt = com limites de y inclusos
 alt2 = ((event.y)/cHeight)*150 // alt2 = sem limites de y inclusos
 mousex = ((event.x - (bodyWidth - cWidth)/2)/cWidth)*300 // mousex dentro das coordenadas do canva
 if (alt >= 50 && alt <= 120) {
 } else if (alt < 50) {
  alt = 50
 }else if (alt > 120){
  alt = 120
 }
 mousey = alt + 65.5 - yinitial // 65.5 - referente ao padding superior
 mousey2 = alt2 + 65.5 - yinitial

//this.document.getElementById('par3').innerText = 'mousey: ' + mousey


 if (mousedown == true && dot != -1) {
 //beeds[dot].y = mousey - yinitial
   
 }else{
    dot = -1
 }
    
  
 for (beed in beeds) {
   if (mousedown == true && mousex < beeds[beed].xsup + xinitial && mousex > beeds[beed].xinf + xinitial && mousey2 < beeds[beed].ysup && mousey2 > beeds[beed].yinf && beed == 0 && beed < beedsnumber - 5) {
         dot = beed
         //beeds[dot].y = mousey - yinitial
         //beeds[beed].y = mousey - yinitial
   }
 }
 
})

window.addEventListener('mousedown', function (event) {
    mousedown = true
})

window.addEventListener('mouseup', function (event) {
    mousedown = false
    dot = -1
})

// quando o atrito muda
function changeDamping() {
    changedamping = true
    gamma = Number(document.getElementById('damping').value)*-1
}

// quando a tensão muda
function changeTension() {
    changetension = true
    tension = Number(document.getElementById('tension').value)
}

function f() {
    return Math.exp(gamma*timer)
}









function sen(number) {
    return Math.sin(number)
}

function cos(number) {
    return Math.cos(number)
}