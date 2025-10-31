const errorIcon = document.querySelector('.error-icon')
const submit = document.querySelector('.submit-btn')
const emailInput = document.querySelector('.email-input')
const errorText = document.querySelector('.error-text')

submit.addEventListener('click', function() {
    if (emailInput.value.endsWith('@gmail.com')){
        errorIcon.classList.remove('active')
        emailInput.classList.remove('active')
        errorText.classList.remove('active')
    }
    else {
        errorIcon.classList.add('active')
        emailInput.classList.add('active')
        errorText.classList.add('active')
    }
})