const modal = document.querySelector('dialog')
document.querySelectorAll('[data-resume]').forEach(button => {
  button.onclick = () => modal.showModal()
})
modal.querySelector('.primary').onclick = () => window.print()
modal.querySelector('.close').onclick = () => modal.close()
modal.onclick = event => {
  if (event.target === modal) modal.close()
}
const links=[...document.querySelectorAll('nav a')]
function highlight(){
 const current=links.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.45).pop()
 links.forEach(link=>link.classList.toggle('active',link===current))
}
addEventListener('scroll',highlight)
highlight()
