import './styles.css'
import * as allQuestions from './questions.js'

const partButtons = document.querySelector('.parts')
const openModalButton = document.querySelector('.info-button')
const infoModal = document.querySelector('.info-modal')
partButtons.addEventListener('click', beginPart, { once: true })
openModalButton.addEventListener('click', () => {
  infoModal.showModal()
  // scroll the modal to top
  infoModal.scrollTop = 0
  document.body.classList.add('scroll-disabled')
  const closeModalButton = document.querySelector('.close-info-button')
  closeModalButton.addEventListener(
    'click',
    () => {
      infoModal.close()
      document.body.classList.remove('scroll-disabled')
    },
    { once: true }
  )
})

function beginPart(e) {
  const targetTextContent = e.target.textContent
  const targetPart = targetTextContent.at(-1)
  if (targetPart === '1') {
    updateTitle('Practicing Part 1')
    renderPracticeUI(1)
  } else if (targetPart === '2') {
    updateTitle('Practicing Part 2')
    renderPracticeUI(2)
  } else if (targetPart === '3') {
    updateTitle('Practicing Part 3')
    renderPracticeUI(3)
  }
  const parts = document.querySelector('.parts')
  parts.remove()
  openModalButton.remove()
  const formatTitle = document.querySelector('.format-title')
  formatTitle.remove()
  const formats = document.querySelector('.format-wrapper')
  formats.remove()
}

function updateTitle(text) {
  const title = document.querySelector('.hero-title')
  title.textContent = text
}

function updateInstruction(text) {
  const instruction = document.querySelector('.hero-text')
  instruction.textContent = text
}

function renderPracticeUI(part) {
  const questionBox = document.createElement('div')
  questionBox.classList.add('question-box')
  const question = document.createElement('h4')
  question.classList.add('question')
  questionBox.appendChild(question)
  document.body.appendChild(questionBox)
  const buttons = document.createElement('nav')
  buttons.classList.add('buttons')
  const exitButton = document.createElement('button')
  exitButton.type = 'button'
  exitButton.classList.add('exit-button')
  exitButton.textContent = 'Exit'
  exitButton.addEventListener(
    'click',
    () => {
      location.reload()
    },
    { once: true }
  )
  buttons.appendChild(exitButton)
  if (part === 1) {
    question.textContent = getQuestion(1)
    const nextButton = document.createElement('button')
    nextButton.type = 'button'
    nextButton.classList.add('next-button')
    nextButton.textContent = 'Next Question'
    buttons.appendChild(nextButton)
    updateInstruction("Answer the provided question! Click 'Next Question' when you're done.")
    nextButton.addEventListener('click', () => nextQuestion(part))
  } else if (part === 2) {
    const questionObject = getQuestion(2)
    question.textContent = questionObject.title + ', you should say:'
    for (const point of questionObject.points) {
      const pointElement = document.createElement('p')
      pointElement.classList.add('point')
      pointElement.textContent = '- ' + point
      questionBox.appendChild(pointElement)
    }
    const timerBox = document.createElement('div')
    timerBox.classList.add('timer-box')
    const timer = document.createElement('p')
    timer.classList.add('timer')
    timer.textContent = '1 : 00'
    timerBox.appendChild(timer)
    document.body.appendChild(timerBox)
    updateInstruction('Prepare to answer the provided question! You have one minute to prepare.')
    setTimeout(() => {
      initCountdown()
    }, ONE_SECOND)
  } else if (part === 3) {
    const questionObject = getQuestion(3)
    const topicText = document.createElement('p')
    topicText.classList.add('topic')
    topicText.textContent = 'Topic: ' + questionObject.topic + ' (' + questionObject.id + '.1)'
    // inserts topicText before question
    questionBox.prepend(topicText)
    question.textContent = questionObject.questions[0]
    const timerBox = document.createElement('div')
    timerBox.classList.add('timer-box')
    const timerText = document.createElement('p')
    timerText.classList.add('timer')
    timerText.textContent = '0 : 00'
    timerBox.appendChild(timerText)
    document.body.appendChild(timerBox)
    const timer = initTimer(3)
    const nextButton = document.createElement('button')
    nextButton.type = 'button'
    nextButton.classList.add('next-button')
    nextButton.textContent = 'Next Question'
    buttons.appendChild(nextButton)
    updateInstruction("Answer the provided question! Click 'Next Question' when you're done.")
    nextButton.addEventListener(
      'click',
      () => {
        clearInterval(timer)
        nextQuestion(part)
      },
      { once: true }
    )
  }
  // buttons should always be "at the end" of the UI, so its appended last
  document.body.appendChild(buttons)
}

const usedQuestions = []
const ONE_SECOND = 1000

function getQuestion(part) {
  if (part === 1) {
    const questions = allQuestions.part1
    // resets usedQuestions if there are no more unique questions
    if (usedQuestions.length === questions.length) {
      alert('All unique questions have been used up! Questions will now be repeated.')
      for (let i = usedQuestions.length; i > 0; i--) {
        usedQuestions.pop()
      }
    }
    const questionNumber = Math.floor(Math.random() * questions.length)
    const question = questions[questionNumber]
    // ensures question chosen has not been repeated
    if (usedQuestions.includes(question)) {
      // returns the question obtained from the rerun for displaying
      return getQuestion(part)
    } else {
      usedQuestions.push(question)
      return question
    }
  } else if (part === 2) {
    const questions = allQuestions.part2
    // resets usedQuestions if there are no more unique questions
    if (usedQuestions.length === questions.length) {
      alert('All unique questions have been used up! Questions will now be repeated.')
      for (let i = usedQuestions.length; i > 0; i--) {
        usedQuestions.pop()
      }
    }
    const questionNumber = Math.floor(Math.random() * questions.length)
    const question = questions[questionNumber]
    // ensures question chosen has not been repeated
    if (usedQuestions.some((usedQuestion) => usedQuestion.title === question.title)) {
      // returns the question obtained from the rerun for displaying
      return getQuestion(part)
    } else {
      usedQuestions.push(question)
      return question
    }
  } else if (part === 3) {
    const questions = allQuestions.part3
    // resets usedQuestions if there are no more unique questions
    if (usedQuestions.length === questions.length) {
      alert('All unique questions have been used up! Questions will now be repeated.')
      for (let i = usedQuestions.length; i > 0; i--) {
        usedQuestions.pop()
      }
    }
    const questionNumber = Math.floor(Math.random() * questions.length)
    const question = questions[questionNumber]
    // ensures question chosen has not been repeated
    if (usedQuestions.some((usedQuestion) => usedQuestion.topic === question.topic)) {
      // returns the question obtained from the rerun for displaying
      return getQuestion(part)
    } else {
      return question
    }
  }
}

function nextQuestion(part) {
  if (part === 1) {
    const question = getQuestion(part)
    const questionText = document.querySelector('.question')
    questionText.textContent = question
    // remove existing next-button and add it again to fix mobile hover animation staying after click
    const oldNextButton = document.querySelector('.next-button')
    oldNextButton.remove()
    const buttons = document.querySelector('.buttons')
    const nextButton = document.createElement('button')
    nextButton.type = 'button'
    nextButton.classList.add('next-button')
    nextButton.textContent = 'Next Question'
    buttons.appendChild(nextButton)
    updateInstruction("Answer the provided question! Click 'Next Question' when you're done.")
    nextButton.addEventListener('click', () => nextQuestion(part), {once: true})
  } else if (part === 2) {
    // remove all existing points first
    const questionBoxPoints = document.querySelectorAll('.question-box p')
    for (const point of questionBoxPoints) {
      point.remove()
    }
    const question = getQuestion(part)
    const questionText = document.querySelector('.question')
    questionText.textContent = question.title + ', you should say:'
    const questionBox = document.querySelector('.question-box')
    for (const point of question.points) {
      const pointElement = document.createElement('p')
      pointElement.classList.add('point')
      pointElement.textContent = '- ' + point
      questionBox.appendChild(pointElement)
    }
    const timer = document.querySelector('.timer')
    timer.classList.remove('safe', 'warning')
    timer.textContent = '1 : 00'
    updateInstruction('Prepare to answer the provided question! You have one minute to prepare.')
    setTimeout(() => {
      initCountdown()
    }, ONE_SECOND)
  } else if (part === 3) {
    // questions are stored again here for keeping track of progress within a question
    const questions = allQuestions.part3
    const topicText = document.querySelector('.topic')
    const timerText = document.querySelector('.timer')
    const questionText = document.querySelector('.question')
    // uses the (x.y) at the end of the topic to identify what question to display
    const topicID = topicText.textContent.at(-4)
    const questionNumber = topicText.textContent.at(-2)
    const currentTopic = questions[topicID - 1]
    if (questionNumber < currentTopic.questions.length) {
      questionText.textContent = currentTopic.questions[questionNumber]
      const topicText = document.querySelector('.topic')
      topicText.textContent =
        'Topic: ' + currentTopic.topic + ' (' + topicID + '.' + (Number(questionNumber) + 1) + ')'
    } else {
      usedQuestions.push(currentTopic)
      const questionObject = getQuestion(3)
      topicText.textContent = 'Topic: ' + questionObject.topic + ' (' + questionObject.id + '.1)'
      questionText.textContent = questionObject.questions[0]
    }
    // remove existing next-button and add it again to fix mobile hover animation staying after click
    const oldNextButton = document.querySelector('.next-button')
    oldNextButton.remove()
    timerText.classList.remove('safe', 'warning')
    timerText.textContent = '0 : 00'
    const timer = initTimer(3)
    const nextButton = document.createElement('button')
    nextButton.type = 'button'
    nextButton.classList.add('next-button')
    nextButton.textContent = 'Next Question'
    const buttons = document.querySelector('.buttons')
    buttons.appendChild(nextButton)
    nextButton.addEventListener(
      'click',
      () => {
        clearInterval(timer)
        nextQuestion(part)
      },
      { once: true }
    )
  }
}

function initCountdown() {
  const timerText = document.querySelector('.timer')
  const minute = 0
  let seconds = 59
  timerText.textContent = minute + ' : ' + seconds
  const countdown = setInterval(() => {
    seconds--
    if (seconds < 10) {
      timerText.textContent = minute + ' : 0' + seconds
    } else {
      timerText.textContent = minute + ' : ' + seconds
    }
    if (seconds <= 10) {
      timerText.classList.add('warning')
    }
    if (seconds <= 0) {
      clearInterval(countdown)
      updateInstruction(
        "Answer the given question now! Your answer should be around 2 minutes long. Press 'Next Question' when you're done!"
      )
      // pass timer into showNextButton so that it can be cleared
      const timer = initTimer(2)
      showNextButton(2, timer)
    }
  }, ONE_SECOND)
}

function showNextButton(part, timer) {
  const buttons = document.querySelector('.buttons')
  const nextButton = document.createElement('button')
  nextButton.type = 'button'
  nextButton.classList.add('next-button')
  nextButton.textContent = 'Next Question'
  buttons.appendChild(nextButton)
  nextButton.addEventListener(
    'click',
    () => {
      clearInterval(timer)
      nextQuestion(part)
      nextButton.remove()
    },
    { once: true }
  )
}

function initTimer(part) {
  const timerText = document.querySelector('.timer')
  let minute = 0
  let seconds = 0
  if (part === 3) {
    timerText.classList.add('warning')
  }
  timerText.textContent = '0 : 00'
  const timer = setInterval(() => {
    if (seconds < 59) {
      seconds++
    } else {
      seconds = 0
      minute++
    }
    if (seconds < 10) {
      timerText.textContent = minute + ' : 0' + seconds
    } else {
      timerText.textContent = minute + ' : ' + seconds
    }
    if (part === 2) {
      if (minute <= 1 && seconds < 45) {
        timerText.classList.add('warning')
      }
      if (minute === 1 && seconds >= 45) {
        timerText.classList.remove('warning')
      }
      if (minute >= 2) {
        timerText.classList.add('safe')
      }
    } else if (part === 3) {
      if (minute === 0 && seconds < 30) {
        timerText.classList.add('warning')
      } else {
        timerText.classList.remove('warning')
        timerText.classList.add('safe')
      }
    }
  }, ONE_SECOND)
  return timer
}
