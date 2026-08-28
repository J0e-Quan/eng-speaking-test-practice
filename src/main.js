import './styles.css'

const partButtons = document.querySelector('.parts')

partButtons.addEventListener('click', beginPart, {once: true})

function beginPart(e) {
  const targetTextContent = e.target.textContent
  const targetPart = targetTextContent.at(-1)
  if (targetPart === '1') {
    updateInstruction("Practicing Part 1")
  } else if (targetPart === '2') {
    updateInstruction("Practicing Part 2")
  } else if (targetPart === '3') {
    updateInstruction("Practicing Part 3")
  }
  // removes everything except .hero-title
  const heroText = document.querySelector('.hero-text')
  heroText.remove()
  const parts = document.querySelector('.parts')
  parts.remove()
  const formatTitle = document.querySelector('.format-title')
  formatTitle.remove()
  const formats = document.querySelector('.format-wrapper')
  formats.remove()
}

function updateInstruction(text) {
  const instruction = document.querySelector('.hero-title')
  instruction.textContent = text
}