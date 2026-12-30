let nan = 1
//let timer = 0
let changetension = false
let changedamping = false
let changefrequency = false
let changeamplitude = false
let changecase = false
let doty = []
let nowdot = -1
let still = false
ys = []
dy = 0
mousey2 = 0
case_osc = 1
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
    gamma = -0.1
    mousedown = false
    amp = 5
    q = 4
    //Math.exp(gamma*t) //f()
    c = document.getElementById('canvas').getContext('2d')
    canv = document.getElementById('canvas')
    cHeight = canv.offsetHeight

    for (n = 0; n < beedsnumber; n++) {
        if (n == 0) {
      object = {xinf: n*radius*2, xcenter: n*radius*2 + radius, xsup: n*radius*2 + 2*radius, y: 0,ycenter: yinitial, yinf: yinitial - radius,ysup: yinitial + radius,  velocity: amp*q}
      beeds.push(object)
        }else{
            object = {xinf: n*radius*2, xcenter: n*radius*2 + radius, xsup: n*radius*2 + 2*radius, y: 0,ycenter: yinitial, yinf: yinitial - radius,ysup: yinitial + radius,  velocity: 0}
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
         startn = case_osc === 1? 1:0
         beeds[0].y = amp*sen(q*timer)
         beeds[0].velocity = amp*q*cos(q*timer)
     for (n = startn; n <= modos; n++) {
        casedamping = 1
        //kn = (2*n + 1)*pi/(2*L)
        kn = case_osc == 1 ?  n*pi/L : (2*n + 1)*pi/(2*L)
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
       
        let denom = L * kn * (((kn*v)**2 - q**2)**2 + 4 * gamma**2 * q**2) // n * pi * (((kn*v)**2 - q**2)**2 + 4 * gamma**2 * q**2)

        let cn = (2 * amp * q**2 * ((kn*v)**2 - q**2 - 4 * gamma**2)) / denom
        let dn = (4 * amp * gamma * q * (kn*v)**2) / denom

        let phi = q * timer
        let cn2 = cn*cos(phi) - dn*sen(phi)
        let dn2 = cn*sen(phi) + dn*cos(phi)

        if (casedamping == 1) {
            an = -q*cn2 - ((2*beeds[0].velocity)/L)*(1/kn)
            bn = -dn2 - ((2*beeds[0].y)/L)*(1/kn)
        } else if (casedamping == 3) {
            bn = -dn2/2 - (q*cn2 - gamma*dn2)/(2*w) + (1/kn)*(-(beeds[0].y)/L - (beeds[0].velocity)/(w*L) + (beeds[0].y*gamma)/(w*L))
            an = -dn2/2 + (q*cn2 - gamma*dn2)/(2*w) + (1/kn)*(-(beeds[0].y)/L + (beeds[0].velocity)/(w*L) - (beeds[0].y*gamma)/(w*L))
        }
        /*
         if (casedamping == 1) {
                an = -q*cn  - (2*beeds[0].velocity)/(n*pi) // - (2*amp*q)/(n*pi)
                bn = -dn -(2*beeds[0].y)/(n*pi)
        }else if (casedamping == 3) {
                bn = - dn/2 - (q*cn - gamma*dn)/(2*w) - (beeds[0].y)/(n*pi) - (beeds[0].velocity)/(n*pi*w) + (beeds[0].y*gamma)/(n*pi*w)
                // -amp*q/(n*pi*w)
                an = - dn/2 + (q*cn - gamma*dn)/(2*w) - (beeds[0].y)/(n*pi) + (beeds[0].velocity)/(n*pi*w) - (beeds[0].y*gamma)/(n*pi*w)
                //amp*q/(n*pi*w)
        }
                */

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
    setInterval(() => {

        if (doty.length == 0) {
                doty.push(mousey2)
            }else if (doty[doty.length - 1] != mousey2) {
                doty = [mousey2]
            }else {
                doty.push(mousey2)
            }

        //this.document.getElementById('par1').innerText = 'wn: ' + (pi * v)/L 
        //this.document.getElementById('par2').innerText = ' gamma: ' + gamma
        //this.document.getElementById('par3').innerText = ' caso: ' + casedamping

        t += 0.018
        timer += 0.018
        //c.clearRect(0, 0, 300, 150)
        for (beed in beeds) {
        x = beeds[beed].xcenter

        // calculando posições das contas
        
      // if (beed != dot) { 
      //document.getElementById('par1').innerText = 
      //document.getElementById('par2').innerText = 'timer: ' + timer
      //document.getElementById('par3').innerText = 't: ' + t + ' tension: ' + tension
      
         if (beed == 0) {
            beeds[beed].y = amp*sen(q*timer)
            beeds[beed].velocity = amp*q*cos(q*timer)
         }
            if (beed != 0) {
                if (case_osc == 1) {
                    beeds[beed].y = amp*sen(q*timer)*(1 - x/L)
                    beeds[beed].velocity = amp*q*cos(q*timer)*(1 - x/L)
                }else{
                    beeds[beed].y = amp*sen(q*timer)
                    beeds[beed].velocity = amp*q*cos(q*timer)
                }

            for (n = startn; n <= modos; n++) {
            //kn = (2*n + 1)*pi/(2*L)
            kn = case_osc == 1 ?  n*pi/L : (2*n + 1)*pi/(2*L)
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
       
        let denom = L * kn * (((kn*v)**2 - q**2)**2 + 4 * gamma**2 * q**2) //n * pi * (((kn*v)**2 - q**2)**2 + 4 * gamma**2 * q**2)

        let cn = (2 * amp * q**2 * ((kn*v)**2 - q**2 - 4 * gamma**2)) / denom
        let dn = (4 * amp * gamma * q * (kn*v)**2) / denom

            nr = case_osc == 1? n - 1:n
            if (casedamping == 1) {
                beeds[beed].y += sen(kn*x)*(f()*(ans[nr]*sen(wn*t) + bns[nr]*cos(wn*t)) + cn*sen(q*timer) + dn*cos(q*timer))
                beeds[beed].velocity += f()*wn*sen(kn*x)*(ans[nr]*cos(wn*t) - bns[nr]*sen(wn*t)) +  gamma*f()*sen(kn*x)*(ans[nr]*sen(wn*t) + bns[nr]*cos(wn*t)) 
                + sen(kn*x)*(cn*q*cos(q*timer) - dn*q*sen(q*timer))

            }else if (casedamping == 3) {
                 beeds[beed].y += (bns[nr] * Math.exp((gamma + wn) * t) + ans[nr] * Math.exp((gamma - wn) * t) + cn*sen(q*timer) + dn*cos(q*timer)) * sen(kn*x)
                 beeds[beed].velocity += ((gamma + wn) * bns[nr] * Math.exp((gamma + wn) * t) + (gamma - wn) * ans[nr] * Math.exp((gamma - wn) * t) + cn*q*cos(q*timer) - dn*q*sen(q*timer)) * sen(kn*x)
            }
       
        }
    }

        beeds[beed].ycenter = yinitial + beeds[beed].y
        beeds[beed].yinf = yinitial + beeds[beed].y - radius
        beeds[beed].ysup = yinitial + beeds[beed].y + radius

    }

    //document.getElementById('par1').innerText =  'dot: ' + dot
    //document.getElementById('par2').innerText =  'mousedown: ' + mousedown


    drawWave()
},0)

   setInterval(() => {
     if (changedamping == true || changefrequency == true || changetension == true || changeamplitude == true || changecase == true) {
            //console.log('doty',doty.length)
            if (dot != -1) {
            }
            //tension += 0.1
            case_osc = Number(document.getElementById('case').value)
            gamma = Number(document.getElementById('damping').value)*-1
            tension = Number(document.getElementById('tension').value)
            v = (Math.sqrt(tension/density))
            t = 0
            timer = (q*timer)/(Number(document.getElementById('frequency').value))
            q = Number(document.getElementById('frequency').value)
            //amp2*sen(q*timer2) = amp*sen(q*timer)
            //timer = (Math.asin(amp*sen(q*timer)/Number(document.getElementById('amplitude').value)))/q
            amp = Number(document.getElementById('amplitude').value)
            //timer = Math.asin((amp*sen(q*timer))/amp2)
            update()
            changetension = false
            changedamping = false
            changefrequency = false
            changeamplitude = false
            changecase = false
     }

},400)

    // desenhar onda
   function drawWave() {
    c.clearRect(0, 0, 300, 150)
    for (beed in beeds){
        c.beginPath()
        x = beeds[beed].xcenter
        c.arc(x + xinitial,beeds[beed].y + yinitial,radius,0,2*pi) 
        if (beed != dot) {
            c.fillStyle = 'red'
        }else{
            c.fillStyle = 'blue'
        }
        c.fill()
        c.lineWidth = '0.3'
        c.strokeStyle = 'black'
        c.stroke()
        c.closePath()
    }

    beedpos = beeds[0].y + yinitial
    
    

     c.beginPath()
        c.lineWidth = '0.6'
        c.fillStyle = '#B5B6B9'
        comp = 2
        alt = 80
        c.fillRect(xinitial - comp + radius,beedpos + radius,comp + 2,150 - beedpos - radius - 38)
        c.strokeStyle = 'black'
        c.strokeRect(xinitial - comp + radius,beedpos + radius,comp + 2,150 - beedpos - radius - 38)
        c.fill()

         c.beginPath()
            c.strokeStyle = 'black'
            c.lineWidth = '2'
            c.arc(xinitial + radius/2,127,16,0,2*Math.PI)
            c.stroke()
            c.fill()

    /*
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
        */

        beedpos = yinitial

        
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


}

}


/*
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
 
 mousey2 = alt2 + 65.5 - yinitial


 if (mousedown == true && dot != -1) {
   
 }else{
    dot = -1
    document.body.style.cursor = 'default'
 }
    
let dentro = mousex >= xinitial - comp - comp2 && 
             mousex <= xinitial - comp &&
             mousey2 >= beeds[0].y + yinitial - 10 && 
             mousey2 <= beeds[0].y + yinitial + alt2;

    if (mousedown == true && dentro) {
        document.body.style.cursor = 'grab'
        //dot = 0
    }

    if (ys.length == 0) {
        ys.push(mousey2)
    }else if (ys[ys.length - 1] != mousey2) {
        ys.push(mousey2)
    }
    if (ys.length > 1) {
        dy = ys[ys.length - 1] - ys[ys.length - 2]
        ys = []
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

            par = 1
            if (cango == true) {
            if (beeds[0].y + yinitial + dy*par > 120) {
                //beeds[0].y += 120 - yinitial - beeds[0].y
            }else if (beeds[0].y + yinitial + dy*par < 50) {
                //beeds[0].y += 50 - yinitial - beeds[0].y
            }else{
                //beeds[0].y += dy*par
            }
            }
        }
    } 
 
})
*/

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
    //gamma = Number(document.getElementById('damping').value)*-1
}

// quando a tensão muda
function changeTension() {
    changetension = true
    //tension = Number(document.getElementById('tension').value)
}

// quando a frequência muda
function changeFrequency() {
    changefrequency = true
    //q = Number(document.getElementById('frequency').value)
}

function changeCase() {
    changecase = true
    //q = Number(document.getElementById('frequency').value)
}

function changeAmplitude() {
    changeamplitude = true
    //q = Number(document.getElementById('frequency').value)
}

function f() {
    return Math.exp(gamma*t)
}









function sen(number) {
    return Math.sin(number)
}

function cos(number) {
    return Math.cos(number)
}

