const form = document.querySelector('.Form')
console.log('form', form);

const input = document.querySelector('.formInput')
console.log("input", input);

const entriesContainer = document.querySelector('.Entries')

const createEntry = (text) =>{
  let entry = document.createElement('div');
  entry.classList.add('Entry')

  let textElement = document.createElement('h3')
  textElement.classList.add('Entry__Title')

  textElement.innerText = text
  entry.appendChild(textElement)

  return entry;
  
}

const entries = [
 
]

const renderEntries = () =>{
  entriesContainer.innerHTML = ''
  
  entries.forEach(entry=>{
    entriesContainer.appendChild(createEntry(entry))
  })
}

const errorMessageContainer = document.querySelector('.Form__error')
const showErrorMessage = (message) => {
  errorMessageContainer.innerText = message
}

const hideErrorMessage  = () => {
  errorMessageContainer.innerText = ''
}

input.addEventListener('keydown', () => {
  hideErrorMessage()
})

form.addEventListener('submit', function(event){
  event.preventDefault()
  console.log('Form Submission');

  const value = input.value
  console.log('value', value)

  if(!value.trim()){
    showErrorMessage('Please write something')
    return
  }

  entries.push(value)
  renderEntries()

  input.value = ''
})




