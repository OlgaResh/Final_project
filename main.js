// language

const language = document.querySelector('.language')
const languageBtn = document.querySelector('.language__btn')

languageBtn.addEventListener('click', () => {
  language.classList.toggle('active')
})

// dropdown

const dropdowns = document.querySelectorAll('.dropdown')

dropdowns.forEach((drop) => {
  const btn = drop.querySelector('.dropdown__btn')

  btn.addEventListener('click', () => {
    dropdowns.forEach((item) => {
      if (item !== drop) {
        item.classList.remove('active')
      }
    })

    drop.classList.toggle('active')
  })
})

// close when click outside

document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    dropdowns.forEach((item) => item.classList.remove('active'))
  }

  if (!e.target.closest('.language')) {
    language.classList.remove('active')
  }
})
