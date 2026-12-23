const projects=[
 ['Buttonory','Shopify app','I built and published Buttonory on the Shopify App Store. Have a store that needs a custom feature? Tell me how it should work.'],
 ['Forma','3D concept','A product identity study exploring how repeated black discs can form a single sculptural silhouette against vivid orange.'],
 ['Aether','Landscape concept','A travel cover made with procedurally generated mountain ridges. Each layer fades into the mist to create depth.'],
 ['Strata','3D concept','A study of translucent layers, rounded edges and light for a software brand.']
]
const grid=document.querySelector('.grid'),modal=document.querySelector('dialog'),article=modal.querySelector('article')
function openDetail(html){
 article.innerHTML=html
 modal.showModal()
 modal.scrollTop=0
}
projects.forEach(([name,type,description],index)=>{
 const card=document.createElement('button')
 const cover=`<div class="cover ${name}"><strong>${name}${index===1?'®':''}</strong></div>`
 card.innerHTML=cover+`<div class="caption">${name}<small>${type}</small></div><b><em class="arrow"></em></b>`
 card.onclick=()=>openDetail(cover+`<h2 id="title">${name}</h2><small>${type}</small><p>${description}</p>`+
 (index===0?'<a class="primary" href="https://apps.shopify.com/search?q=Buttonory" target="_blank" rel="noopener">Find on Shopify <em class="arrow"></em></a>':''))
 grid.append(card)
})
document.querySelectorAll('[data-resume]').forEach(button=>button.onclick=()=>{
 openDetail(`<h2 id="title">Sorav</h2><p>Vibe Coder · Delhi, India<br><a href="mailto:hello@sorav.tech">hello@sorav.tech</a> · sorav.tech</p>${document.querySelector('.bio p').outerHTML}${document.querySelector('dl').outerHTML}<p>Available for custom development projects.</p><button class="primary">Print / Save PDF ↓</button>`)
 article.querySelector('button').onclick=()=>window.print()
})
modal.querySelector('.close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
const views=document.querySelectorAll('.switch button')
views.forEach((button,i)=>button.onclick=()=>{
 grid.classList.toggle('list',i===1)
 views.forEach(v=>v.setAttribute('aria-pressed',v===button))
})
const links=[...document.querySelectorAll('nav a')]
function highlight(){
 const current=links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.45).pop()
 links.forEach(link=>link.classList.toggle('active',link===current))
}
addEventListener('scroll',highlight)
highlight()
