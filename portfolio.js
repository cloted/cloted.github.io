const modal = document.querySelector('dialog')
document.querySelectorAll('[data-resume]').forEach(button => {
  button.onclick = () => modal.showModal()
})
modal.querySelector('.primary').onclick = () => window.print()
modal.querySelector('.close').onclick = () => modal.close()
modal.onclick = event => {
  if (event.target === modal) modal.close()
}

const colors = document.querySelectorAll('.colors button')
const radius = document.querySelector('.demo input')
const label = document.querySelector('.demo select')
const preview = document.querySelector('#preview')

function chooseColor(button) {
  colors.forEach(color => color.setAttribute('aria-pressed', color === button))
  preview.style.backgroundColor = button.style.getPropertyValue('--color')
}
function updatePreview() {
  preview.style.borderRadius = radius.value + 'px'
  preview.textContent = label.value
}
colors.forEach(button => button.onclick = () => chooseColor(button))
radius.oninput = label.onchange = updatePreview
document.querySelector('#reset').onclick = () => {
  radius.value = radius.defaultValue
  label.selectedIndex = 0
  chooseColor(colors[0])
  updatePreview()
}
updatePreview()

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('entered')
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('.reveal').forEach(section => observer.observe(section))
}
