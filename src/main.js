import './styles.css'

const partButtons = document.querySelector('.parts')

partButtons.addEventListener('click', beginPart, {once: true})

function beginPart(e) {
  const targetTextContent = e.target.textContent
  const targetPart = targetTextContent.at(-1)
  if (targetPart === '1') {
    updateTitle("Practicing Part 1")
    renderPracticeUI(1)
  } else if (targetPart === '2') {
    updateTitle("Practicing Part 2")
    renderPracticeUI(2)
  } else if (targetPart === '3') {
    updateTitle("Practicing Part 3")
    renderPracticeUI(3)
  }
  const parts = document.querySelector('.parts')
  parts.remove()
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
  exitButton.addEventListener('click', () => {window.location.href ='/'}, {once: true})
  buttons.appendChild(exitButton)
  if (part === 1) {
    question.textContent = getQuestion(1)
    const nextButton = document.createElement('button')
    nextButton.type = 'button'
    nextButton.classList.add('next-button')
    nextButton.textContent = 'Next Question'
    buttons.appendChild(nextButton)
    updateInstruction("Answer the provided question! Click 'Next Question' when you're done, or 'Exit' if you want to stop early.")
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
    updateInstruction("Prepare to answer the provided question! You have one minute to prepare.")
    setTimeout(() => {
      initCountdown()
    }, ONE_SECOND);
  }
  // buttons should always be "at the end" of the UI, so its appended last
  document.body.appendChild(buttons)
}

const usedQuestions = []
const ONE_SECOND = 1000

function getQuestion(part) {
  if (part === 1) {
    const questions =[
      'If you had the chance, would you change course?',
      'What was your first day at college like?',
      'Where is your hometown?',
      'Do you like your hometown?',
      'Do you often visit your hometown?',
      'What is your hometown like?',
      'Has your hometown changed much since you were a child?',
      'Where do you live?',
      'What is your neighbourhood like?',
      'Are you good at art?',
      'Have you ever been to an art gallery?',
      'Do you usually celebrate your birthdays?',
      'How did you celebrate your last birthday?',
      'What kind of clothes do you usually wear?',
      'Do you often use a computer?',
      'Do you prefer deskops or laptops?',
      'What do you use your computer for?',
      'What is your daily routine?',
      'Do you usually have the same routine every day?',
      'Who are you closest to in your family?',
      'Do you prefer spending time with your family or friends?',
      'What is your favourite food?',
      'Is there any food you dislike?',
      'Do you have a healthy diet?',
      'Do you prefer going out on your own or with friends?',
      'Do you have a hobby?',
      'What hobbies are popular in your country?',
      'How many foreign languages do you speak?',
      'What is your favourite leisure activity?',
      'Do you prefer to spend your free time with other people or alone?',
      'Do you think leisure time is important?',
      'What is your favourite type of music?',
      'How do you usually get your news?',
      'Do you have a pet?',
      'Do you like animals?',
      'Do you often read?',
      'Do you have any e-books?',
      'Do you like sport?',
      'What is your favourite sport?',
      'Do you ever use public transport?',
      'What is your favourite mode of transport?',
      'Do you like the weather in your country?'
    ]
    // resets usedQuestions if there are no more unique questions
    if (usedQuestions.length === questions.length) {
      alert('All unique questions have been used up! Questions will now be repeated.')
      for (let i = usedQuestions.length; i > 0; i--) {
        usedQuestions.pop()
      }
    }
    const questionNumber = Math.floor(Math.random() * (questions.length))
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
    const questions = [
      {
        title: 'Describe a book you have recently read',
        points: [
          'what kind of book it is',
          'what it is about',
          'what sort of people would enjoy it',
          'and explain why you like it'
        ]
      },
      {
        title: 'Describe a piece of advice you recently received',
        points: [
          'when this happened',
          'who gave you the advice',
          'what the advice was',
          'and explain how you felt about the advice'
        ]
      },
      {
        title: 'Describe a time you were embarassed',
        points: [
          'when it was',
          'who you were with',
          'what happened',
          'and how you coped afterwards'
        ]
      },
      {
        title: 'Describe an interesting hobby',
        points: [
          'what it is',
          'what kind of people do it',
          'how it is done',
          'and explain why you think it is interesting'
        ]
      },
      {
        title: 'Describe a family member you like',
        points: [
          'who it is',
          'what relationship you have to that person',
          'what that person is like',
          'what you do together',
          'and explain why you get on so well'
        ]
      },
      {
        title: 'Describe a gift you recently gave someone',
        points: [
          'who you gave it to',
          'what kind of person he/she is',
          'what the gift was',
          'what occassion the gift was for',
          'and explain why you chose that gift'
        ]
      },
      {
        title: 'Describe a useful website',
        points: [
          'what it is',
          'how often you visit it',
          'what kind of site it is',
          'what kind of information it offers',
          'and explain why you think it is useful'
        ]
      },
      {
        title: 'Describe something you do to relax',
        points: [
          'what it is',
          'where you do it',
          'when you first did it',
          'and why you find it relaxing'
        ]
      },
      {
        title: 'Describe a place you have recently visited',
        points: [
          'where you went',
          'who you went with',
          'how you got there',
          'and explain why you enjoyed it'
        ]
      },
      {
        title:  'Describe an unexpected event you experienced',
        points: [
          'what it was',
          'when it happened',
          'who was there',
          'why it was unexpected',
          'and explain why you enjoyed it'
        ]
      }
    ]
    // resets usedQuestions if there are no more unique questions
    if (usedQuestions.length === questions.length) {
      alert('All unique questions have been used up! Questions will now be repeated.')
      for (let i = usedQuestions.length; i > 0; i--) {
        usedQuestions.pop()
      }
    }
    const questionNumber = Math.floor(Math.random() * (questions.length))
    const question = questions[questionNumber]
    // ensures question chosen has not been repeated
    if (usedQuestions.some(usedQuestion => usedQuestion.title === question.title)) {
      // returns the question obtained from the rerun for displaying
      return getQuestion(part)
    } else {
      usedQuestions.push(question)
      return question
    }
  }
}

function nextQuestion(part) {
  if (part === 1) {
    const question = getQuestion(part)
    const questionText = document.querySelector('.question')
    questionText.textContent = question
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
    timer.textContent = "1 : 00"
    updateInstruction("Prepare to answer the provided question! You have one minute to prepare.")
    setTimeout(() => {
      initCountdown()
    }, ONE_SECOND);
  }

}

async function initCountdown() {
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
      updateInstruction("Answer the given question now! Your answer should be around 2 minutes long. Press 'Next Question' when you're done!")
      // pass timer into showNextButton so that it can be cleared
      const timer = initTimer(2)
      showNextButton(2, timer)
    }
  }, ONE_SECOND);
}

function showNextButton(part, timer) {
  const buttons = document.querySelector('.buttons')
  const nextButton = document.createElement('button')
  nextButton.type = 'button'
  nextButton.classList.add('next-button')
  nextButton.textContent = 'Next Question'
  buttons.appendChild(nextButton)
  nextButton.addEventListener('click', () => {
    clearInterval(timer)
    nextQuestion(part)
    nextButton.remove()
  }, {once: true})
}

function initTimer(part) {
  const timerText = document.querySelector('.timer')
  let minute = 0
  let seconds = 0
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
    }
  }, ONE_SECOND);
  return timer
}