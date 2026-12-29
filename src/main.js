import { OrbitControls } from 'three/examples/jsm/Addons.js'
import './style.css'
import * as THREE from 'three'

const canvas1 = document.querySelector('#webgl')
const enter = document.querySelector(".enter")
const intro = document.querySelector(".intro")
const introm = document.querySelector("#intromusic")
const musicon = document.querySelector("#musicon")
const musicof = document.querySelector("#musicof")
const popup = document.querySelector(".popup")
const name = document.querySelector("#name")
const demo2 = document.querySelector(".demo2")
const bu = document.querySelector(".bu")
const blastm = document.querySelector("#blastmusic")
const width = window.innerWidth * 0.6
const height = window.innerHeight * 0.3
const timer = new THREE.Timer()

//     =======================FOR TRACKING PURPOSE ONLY(USES INSIDE 3 FUNCTION)==========================

function dwrite(content, pdemo2, dm){
  if(dm<pdemo2.length){
    content.textContent += pdemo2[dm]
    dm++
    setTimeout(()=>dwrite(content, pdemo2, dm), 50)
  }
}

function gsapanimation(){
  gsap.from(".earthq",{
    y: -40,
    opacity: 0,
    duration: 1.5
  }) 
  const demo2q = "A new journey begins here..."
  demo2.textContent = ""
  let d = 0
  dwrite(demo2, demo2q, d)

  gsap.from(".y", {
    opacity: 0,
    duration: 1,
    delay: 1.5,
    scale: 0.5,
    onComplete: ()=>{
      const buq = "Another journey around the Sun. Another opportunity to dream, grow, explore and make life beautiful."
      bu.textContent = ""
      let b = 0
      dwrite(bu, buq, b)
    }
  })

  gsap.from(".enter", {
    y: 20,
    opacity: 0,
    delay: 7,
    duration: 1.5,
    ease: "power2.out"
  })

  gsap.to(".enter", {
    boxShadow: "inset 5px 5px 0px rgb(2, 255, 107)", 
    color: "rgb(7, 117, 241)",
    repeat: -1,
    duration: 1,
    yoyo: true,
    ease: "circ.Out"
  })
  gsap.from("#point", {
    opacity: 0,
    delay: 8,
    ease: "power2.out"
  })
  gsap.to("#point", {
    y: "7vh",
    repeat: -1,
    yoyo: true
  })
  gsap.from("#click", {
    opacity: 0,
    delay: 8,
    ease: "power2.out"
  })
  gsap.to("#click", {
    color: "red",
    fontSize: "20px",
    repeat: -1,
    yoyo: true,
    ease: "circ.inOut"
  })
}

//   ===========================

musicon.addEventListener("click", ()=>{
  if(name&&name.value.trim()!=""){
    introm.currentTime = 107
    introm.play()
    introm.volume = 0.15
    popup.style.display = "none"
    intro.style.display = "block"
    gsapanimation()
  }
  else{
    alert("Please enter your name!")
  }
})

musicof.addEventListener("click", ()=>{
  if(name&&name.value.trim()!=""){
    popup.style.display = "none"
    intro.style.display = "block"
    gsapanimation()
  }
  else{
    alert("Please enter your name!")
  }
})

const scene = new THREE.Scene()
scene.background = new THREE.Color('rgb(0, 3, 14)')

const textureloader = new THREE.TextureLoader()
const eartht = textureloader.load("./earthmap.png")
eartht.colorSpace = THREE.SRGBColorSpace
const geometry = new THREE.SphereGeometry(5, 32, 16)
const material = new THREE.MeshStandardMaterial({map: eartht})
const earth = new THREE.Mesh(geometry,material)
scene.add(earth)

const light = new THREE.DirectionalLight( 'white', 2 );
light.position.set(-5, 3, 5)
scene.add( light );

const hemisphereLight = new THREE.HemisphereLight(0x9ccbff, 0x080d20, 0.5);
scene.add(hemisphereLight);

const blueLight = new THREE.PointLight(0x388bff, 8, 20);
blueLight.position.set(4, 1, -4);
scene.add(blueLight);

const camera = new THREE.PerspectiveCamera(75, width/height, 0.1, 1000)
camera.position.z = 10
scene.add(camera)

let renderer = new THREE.WebGLRenderer({canvas: canvas1})
renderer.setSize(width, height)

const control = new OrbitControls(camera, renderer.domElement)

function animation(){
  timer.update()
  let delta = timer.getDelta()
  earth.rotation.x += delta/10
  earth.rotation.y += delta/10
  earth.rotation.z += delta/10
  control.update()
  renderer.render(scene,camera)
  requestAnimationFrame(animation)
}
animation()

enter.addEventListener("click", ()=>{
  intro.style.display = "none" 
  main.style.display = "block"

  gsap.to("#no", {
    y: -20,
    duration: 1.5,
    opacity: 0,
    onComplete: ()=>{
      no.textContent = "7"
      gsap.fromTo("#no",
        {opacity: 0, y: 70},
        {opacity: 1, y: 10, duration: 3}
      )
    }
  })

  launchFireworks(25, 53, 0)

  const wel = document.createElement("div")
  wel.classList.add("wel")
  const d = "Welcome to"
  let i = 0
  function write(){
    if(i<d.length){
      wel.innerHTML += d[i]
      i++
      setTimeout(write, 300)
    }
  }
  write()

  main.appendChild(wel)

  const nam = document.createElement("div")
  nam.classList.add("nam")
  gsap.from(".nam", {
    opacity: 0,
    delay: 1.5,
    duration: 1.5,
    onComplete: ()=>{
      let n = "USER!"
      if(name&&name.value.trim()!="") n = name.value + "!"
      let j = 0
      function writen(){
        if(j<n.length){
          nam.innerHTML += n[j]
          j++
          setTimeout(writen, 300)
        }
      }
      writen()
    }
  })

  main.appendChild(nam)

  gsap.from(".wish", {
    scale: 0,
    opacity: 0,
    rotation: 360,
    ease: "elastic.inOut",
    delay: 3,
    duration: 2,
    onComplete: ()=>{
      const quotes = document.querySelector(".quotes")
      let count = 0
      const query = "May this new year bring you closer to your dreams, fill your life with happiness, and give you the strength to achieve more"
      function qwrite() {
        if(count < query.length){
          quotes.textContent += query[count]
          count++
          setTimeout(qwrite, 50)
        }
      }
      qwrite()
    }
  })

  gsap.from(".share2", {
    scale: 0.7,
    repeat: -1,
    delay: 2,
    yoyo: true,
    duration: 2
  })
})

//         ================================ SCENE 2 START HERE =================================

const canvas2 = document.querySelector("#webgl2")
const width2 = window.innerWidth
const height2 = window.innerHeight

//    MAKE STARS HERE

const main = document.querySelector(".main")

for(let i=0; i<180; i++){
  const star = document.createElement("div")
  star.classList.add("star")

  const width = Math.random()*7
  const right = Math.random()*100
  const top = Math.random()*100
  const duration = Math.random()*4
  const delay = Math.random()*4

  star.style.width = `${width}px`
  star.style.height = `${width}px`
  star.style.top = `${top}vh`
  star.style.right = `${right}vw`
  star.style.animationDelay = `${delay}s`
  star.style.animationDuration = `${duration}s`

  main.appendChild(star)
}

//    SHARE LINK

const share2 = document.querySelector(".share2")
share2.addEventListener("click", async () => {
  const senderName = name.value.trim() 
  const shareUrl = `${window.location.origin}${window.location.pathname}?name=${encodeURIComponent(senderName)}`

  const shareData = {
    title: `Happy New Year 2027 from ${senderName}!`,
    text: `✨ ${senderName} sent you a special 3D New Year 2027 wish! Tap to open:`,
    url: shareUrl
  }

  if (navigator.share) {
    try {
      await navigator.share(shareData)
    } catch (err) {
      console.log("Share cancelled")
    }
  } else {
    await navigator.clipboard.writeText(shareUrl)
    const originalText = share2.textContent
    share2.textContent = "✅ Link Copied! Share it now"
    setTimeout(() => {
      share2.textContent = originalText
    }, 2500)
  }
})

//    BLAST HERE

function launchFireworks(l, t, m) {
  for (let i = 0; i < 100; i++) {
    const blast = document.createElement("div")
    blast.classList.add("blast")
    blast.style.top = `${t}vh`
    blast.style.left = `${l}vw`
    main.appendChild(blast)
    const angle = Math.random() * Math.PI * 2
    const distance = gsap.utils.random(50, 200)
    blastm.volume = 1
    setTimeout(()=>blastm.play(), 2800)

    gsap.fromTo(blast, { opacity: 1}, { 
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      scale: gsap.utils.random(0.4, 1.5),
      opacity: 0,
      delay: 3,
      duration: 2,
      duration: gsap.utils.random(1, 2),
      ease: "power2.out",
      immediateRender: false,
      onComplete: () => blast.remove()
    });
  } 
  m++
  if(m<3) setTimeout(()=>launchFireworks(l+15, t-10, m), 1000)
}

//     SCENE MAKES HERE

const scene2 = new THREE.Scene()

const textureloader2 = new THREE.TextureLoader()
const texture2 = textureloader2.load("./earthmap.png")
texture2.colorSpace = THREE.SRGBColorSpace

const geo = new THREE.SphereGeometry(5, 32, 16)
const mat = new THREE.MeshStandardMaterial({map: texture2})
const obj = new THREE.Mesh(geo, mat)
obj.position.y = 2
obj.rotation.y = -Math.PI/1.2
scene2.add(obj)

const light3 = new THREE.AmbientLight('white', 0.3)
scene2.add(light3)

const light2 = new THREE.DirectionalLight('rgb(248, 235, 198)', 3)
light2.position.set(0,9,8)
scene2.add(light2)

const camera2 = new THREE.PerspectiveCamera(75, width2/height2, 0.1, 100)
camera2.position.z = 20
camera2.position.y = 5

scene2.add(camera2)

const renderer2 = new THREE.WebGLRenderer({canvas: canvas2})
renderer2.setSize(width2, height2)

const control2 = new OrbitControls(camera2, renderer2.domElement)

function animation2(){
  timer.update()
  let delta2 = timer.getDelta()*2
  obj.rotation.y += delta2
  control2.update()
  renderer2.render(scene2,camera2)
  requestAnimationFrame(animation2)
}
animation2()