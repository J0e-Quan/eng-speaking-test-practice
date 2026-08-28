import './styles.css'

const partButtons = document.querySelector('.parts')

partButtons.addEventListener('click', beginPart, {once: true})

function beginPart(e) {
  const targetTextContent = e.target.textContent
  const targetPart = targetTextContent.at(-1)
  if (targetPart === '1') {
    console.log('part 1')
  } else if (targetPart === '2') {
    console.log('part 2')
  } else if (targetPart === '3') {
    console.log('part 3')
  }
}