let nan = 1
//let timer = 0
mousey2 = 0
let changetension = false
let changedamping = false
let doty = []
let nowdot = -1
let still = false
dy = 0
timers = []
function start() {
    func2 = 0
    tension = 80
    density = 0.02
    v = (Math.sqrt(tension/density))
    L = 230
    beedsnumber = 60//(L/500)*250
    radius = (L/beedsnumber)/2
    modos = 19 //beedsnumber/4.3 
    ans = []
    bns = []
    beeds = []
    t = 0
    timer = 0
    yinitial = 80 // espaçamento vertical
    xinitial = 40 // espaçamento horizontal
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

    
    update()
    

    function update() {
        //document.getElementById('par4').innerText = ''
         ans = []
         bns = []
     for (n = 0; n <= modos; n++) {
        casedamping = 1
        kn = ((2*n + 1)*pi)/(2*L)
        switch ((kn*v)**2 - gamma**2 > 0) {
            case true:
                w = ((kn*v)**2 - gamma**2)**(1/2)
                casedamping = 1
                break
            case false:
                w = (gamma**2 - (kn*v)**2)**(1/2) 
                casedamping = 3
                break
        }
       
         if (this.casedamping == 1) {
                an = -((2*beeds[0].velocity)/L)*(1/kn)
                bn = -((2*beeds[0].y)/L)*(1/kn)
        }else if (this.casedamping == 3) {
                bn = (1/kn)*(-(this.beeds[0].y)/L - (this.beeds[0].velocity)/(w*L) + (this.beeds[0].y*gamma)/(w*L))
                an = (1/kn)*(-(this.beeds[0].y)/L + (this.beeds[0].velocity)/(w*L) - (this.beeds[0].y*gamma)/(w*L))
        }

        for (beed in beeds) {
            y = beeds[beed].y
            velocity = beeds[beed].velocity
            xf = beeds[beed].xsup // limite superior
            xi = beeds[beed].xinf // limite inferior
            if (casedamping == 1) {
                an += (2/L)*velocity*((-1/kn)*(cos(kn*xf) - cos(kn*xi)))
                bn += (2/L)*y*((-1/kn)*(cos(kn*xf) - cos(kn*xi)))
            }else if (casedamping == 3) {
                an += (((1 / L)*y - 1/(w * L)*velocity + (gamma/(w * L)) * y))*(-(1/kn)*(cos(kn*xf) - cos(kn*xi)))
                bn += (((1 / L)*y + 1/(w * L)*velocity - (gamma/(L * w)) * y))*(-(1/kn)*(cos(kn*xf) - cos(kn*xi)))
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
                doty.push(mousey2)
            }else if (doty[doty.length - 1] != mousey2) {
                doty = [mousey2]
            }else {
                doty.push(mousey2)
            }

         if ((mousedown == true && dot != -1)) {
            if (doty.length == 1) {
            //console.log('doty',doty.length)
            if (dot != -1) {
            //beeds[dot].y = mousey - yinitial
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


        //this.document.getElementById('par1').innerText = 'wn: ' + (pi * v)/L 
        //this.document.getElementById('par2').innerText = ' gamma: ' + gamma
        this.document.getElementById('par3').innerText = 'dot: ' + dot

        t += 0.018
        //c.clearRect(0, 0, 300, 150)
        for (beed in beeds) {
        x = beeds[beed].xcenter

        // calculando posições das contas
        
      // if (beed != dot) { 
      //document.getElementById('par1').innerText = 
      //document.getElementById('par2').innerText = 'timer: ' + timer
      
            if (beed != 0) {

            this.beeds[beed].y = this.beeds[0].y//*(1 - x/this.L)
            this.beeds[beed].velocity = this.beeds[0].velocity//*(1 - x/this.L)

            for (n = 0; n <= modos; n++) {
            kn = n*pi/L 
            kn = ((2*n + 1)*pi)/(2*L)
            switch ((kn*v)**2 - gamma**2 > 0) {
            case true:
                wn = ((kn*v)**2 - gamma**2)**(1/2)
                casedamping = 1
                break
            case false:
                wn = (gamma**2 - (kn*v)**2)**(1/2) 
                casedamping = 3
                break
            }


            if (casedamping == 1) {
                beeds[beed].y += f()*sen(kn*x)*(ans[n]*sen(wn*t) + bns[n]*cos(wn*t))
                beeds[beed].velocity += f()*wn*sen(kn*x)*(ans[n]*cos(wn*t) - bns[n]*sen(wn*t)) +  gamma*f()*sen(kn*x)*(ans[n]*sen(wn*t) + bns[n]*cos(wn*t))

            }else if (casedamping == 3) {
                 beeds[beed].y += (bns[n] * Math.exp((gamma + wn) * t) + ans[n] * Math.exp((gamma - wn) * t)) * sen(kn*x)
                 beeds[beed].velocity += ((gamma + wn) * bns[n] * Math.exp((gamma + wn) * t) + (gamma - wn) * ans[n] * Math.exp((gamma - wn) * t)) * sen(kn*x)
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
        c.strokeStyle = 'black'
        c.stroke()
        c.closePath()
    }

    beedpos = beeds[0].y + yinitial
        c.beginPath()
        c.lineWidth = '0.9'
        c.fillStyle = '#B5B6B9'
        comp = 15
        alt = 7
        c.fillRect(xinitial - comp,beedpos + radius,comp + 2,alt)
        c.strokeRect(xinitial - comp,beedpos + radius, comp + 2,alt)
        c.fill()

        c.beginPath()
        c.fillStyle = '#B5B6B9'
        comp = 15
        alt = 7
        c.fillRect(xinitial - comp,beedpos - radius - alt,comp + 2,alt)
        c.strokeRect(xinitial - comp,beedpos - radius - alt, comp + 2,alt)
        c.fill()

        comp2 = 12
        alt2 = 74
        c.beginPath()
        c.fillStyle = 'rgb(211, 21, 21)'      
        c.fillRect(xinitial - comp - comp2,beedpos - radius - alt,comp2,alt2)
        c.strokeRect(xinitial - comp - comp2,beedpos - radius - alt,comp2,alt2)
        c.fill()

        alt3 = 16
        c.beginPath()
        c.fillStyle = 'gray' 
        c.fillRect(xinitial - comp - comp2, beedpos - radius - alt - alt3,comp + comp2 + 2,alt3)
        c.strokeStyle = 'black'
        c.strokeRect(xinitial - comp - comp2, beedpos - radius -alt - alt3,comp + comp2 + 2,alt3)
        c.fill()

        c.fillStyle = 'black' 
        c.fillRect(xinitial - comp - comp2,beedpos - alt,comp2/2,alt2/3)
        c.fill()

    /*
            c.beginPath()
            c.lineWidth = '4.4'
            c.strokeStyle = 'black'
            c.moveTo(  2*radius*( beedsnumber - 1) + radius + xinitial,beedpos + radius)
            c.lineTo(  2*radius*( beedsnumber - 1) + radius + xinitial,beedpos + 45)
            c.stroke() 

            c.beginPath()
            c.lineWidth = '3'
            c.strokeStyle = '#B5B6B9'
            c.moveTo(  2*radius*( beedsnumber - 1) + radius + xinitial,beedpos + radius)
            c.lineTo(  2*radius*( beedsnumber - 1) + radius + xinitial,beedpos + 45)
            c.stroke()

            c.beginPath()
            c.lineWidth = '11'
            c.strokeStyle = 'black'
            c.moveTo( 2*radius*( beedsnumber - 1) + radius + xinitial + 1.5,beedpos - 14)
            c.lineTo( 2*radius*( beedsnumber - 1) + radius + xinitial + 1.5,beedpos - 4)
            c.stroke()

            c.beginPath()
            c.lineWidth = '2.6'
            c.strokeStyle = 'black'
            c.moveTo(  2*radius*( beedsnumber - 1) + radius + xinitial + 9,beedpos - 3.6)
            c.lineTo(  2*radius*( beedsnumber - 1) + radius + xinitial - 5.6,beedpos - 3.6)
            c.stroke()

            c.beginPath()
            c.strokeStyle = 'black'
            c.lineWidth = '8'
            c.arc(  2*radius*( beedsnumber - 1) + radius + xinitial + 6.6,beedpos + 1,15,3*Math.PI/2 - 0.6,2*Math.PI)
            c.stroke()


            c.beginPath()
            c.lineWidth = '8'
            c.strokeStyle = 'black'
            c.moveTo( 2*radius*( beedsnumber - 1) + radius + radius + xinitial + 19.6,beedpos + 25)
            c.lineTo( 2*radius*( beedsnumber - 1) + radius + radius + xinitial + 19.6,beedpos - 5)
            c.stroke()

            c.beginPath()
            c.strokeStyle = 'black'
            c.lineWidth = '8'
            c.arc(  2*radius*( beedsnumber - 1) + radius + xinitial + 6.6,beedpos + 18,15,0,Math.PI/2 + 0.5)
            c.stroke()

            c.beginPath()
            c.lineWidth = '11'
            c.strokeStyle = 'black'
            c.moveTo(  2*radius*( beedsnumber - 1) + radius + xinitial + 0.5,beedpos + 26)
            c.lineTo(  2*radius*( beedsnumber - 1) + radius + xinitial + 0.5,beedpos + 35)
            c.stroke()

            c.beginPath()
            c.lineWidth = '4'
            c.strokeStyle = 'black'
            c.moveTo(  2*radius*( beedsnumber - 1) + radius + xinitial - 12.5,beedpos + 45)
            c.lineTo(  2*radius*( beedsnumber - 1) + radius + xinitial + 12.5,beedpos + 45)
            c.stroke()

            c.beginPath()
            c.lineWidth = '3'
            c.strokeStyle = '#B5B6B9'
            c.moveTo(  2*radius*( beedsnumber - 1) + radius + xinitial - 12,beedpos + 45)
            c.lineTo(  2*radius*( beedsnumber - 1) + radius + xinitial + 12,beedpos + 45)
            c.stroke()
*/
            elradius = 5
            c.beginPath()
            c.ellipse(xinitial + 2*radius*beedsnumber + elradius, yinitial + beeds[beeds.length - 1].y, elradius, elradius/3, 0, Math.PI, 2*Math.PI)
            c.strokeStyle = 'black'
            c.stroke()

            c.beginPath()
            c.fillStyle = '#acacac'
            c.fillRect(xinitial + 2*radius*beedsnumber + elradius - 2.5,0,5,150)
            c.lineWidth = '0.4'
            c.strokeRect(xinitial + 2*radius*beedsnumber + elradius - 2.5,0,5,150)

            elradius = 5
            c.beginPath()
            c.ellipse(xinitial + 2*radius*beedsnumber + elradius,yinitial + beeds[beeds.length - 1].y, elradius, elradius/3, 0, 0, Math.PI)
            c.lineWidth = '0.6'
            c.stroke()
            // draw last ball 
            /*
            c.beginPath()
            c.lineWidth = '0.8'
            c.strokeStyle = 'black'
            c.arc(  2*radius*( beedsnumber - 1) + radius + xinitial,yinitial,radius,0,2*Math.PI)
            c.fillStyle = 'red'
            c.fill()
            c.stroke()

            c.beginPath()
            c.arc(  2*radius*( beedsnumber - 1) + radius + xinitial - 1,yinitial - 1.2,radius/3,0,2*Math.PI)
            c.fillStyle = 'white'
            c.fill()
            */
}
  
   setInterval(() => {
    this.document.getElementById('par4').innerText = 'y: ' + Number(Number(beeds[0].y) + Number(yinitial))
    this.document.getElementById('par1').innerText = 'dy: ' + dy
    this.document.getElementById('par2').innerText = 'timers: ' + timers.length

    if (timers.length == 0) {
        timers.push(mousey2)
    }else if (timers[timers.length - 1] != mousey2) {
        timers.push(mousey2)
    }
    if (timers.length > 1) {
        dy = timers[timers.length - 1] - timers[timers.length - 2]
        timers = []
        if (dot != -1) {
            cango = true
            if (beeds[0].y + yinitial >= 120) {
                if (dy < 0) {
                }else{
                    cango = false
                }
            }

            if (beeds[0].y + yinitial <= 50) {
                if (dy > 0) {
                }else{
                    cango = false
                }
            }

            par = 1.2
            if (cango == true) {
            if (beeds[0].y + yinitial + dy*par > 120) {
                beeds[0].y += 120 - yinitial - beeds[0].y
            }else if (beeds[0].y + yinitial + dy*par < 50) {
                beeds[0].y += 50 - yinitial - beeds[0].y
            }else{
                beeds[0].y += dy*par
            }
            }
        }
    }
      //beeds[0].y = mousey - yinitial
   },0)

}



window.addEventListener('mousemove', function (event) {

 cWidth = Number(this.document.getElementById('canvas').offsetWidth) // pega comprimento do canvas
 bodyWidth = Number(this.document.body.offsetWidth) // pega comprimento do body do documento
 alt = ((event.y)/cHeight)*150 // alt = com limites de y inclusos
 alt2 = ((event.y)/cHeight)*150 // alt2 = sem limites de y inclusos
 mousex = ((event.x - (bodyWidth - cWidth)/2)/cWidth)*300 // mousex dentro das coordenadas do canva
 if (alt >= 50 && alt <= 120) {
 } else if (alt < 0) {
  alt = 0
 }else if (alt > 120){
  alt = 120
 }
 //mousey = alt + 59 - yinitial // 65.5 - referente ao padding superior
 mousey2 = alt2 + 59 - yinitial

//this.document.getElementById('par3').innerText = 'mousey: ' + mousey


 if (mousedown == true && dot != -1) {
 //beeds[dot].y = mousey - yinitial
   
 }else{
    dot = -1
    document.body.style.cursor = 'default'
 }
    
    /*
   if (mousedown == true && mousex < beeds[beed].xsup + xinitial && mousex > beeds[beed].xinf + xinitial && mousey2 < beeds[beed].ysup && mousey2 > beeds[beed].yinf && beed == 0 && beed < beedsnumber - 5) {
         dot = beed
         //beeds[dot].y = mousey - yinitial
         //beeds[beed].y = mousey - yinitial
         
   }
  */
   let dentro = mousex >= xinitial - comp - comp2 && 
             mousex <= xinitial - comp &&
             mousey2 >= beeds[0].y + yinitial - 10 && 
             mousey2 <= beeds[0].y + yinitial + alt2;

    if (mousedown == true && dentro) {
        document.body.style.cursor = 'grab'
        dot = 0
        //beeds[0].y = mousey - yinitial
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
