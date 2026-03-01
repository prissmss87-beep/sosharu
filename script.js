const form = document.getElementById("form")
const username_input = document.getElementById("username-input")
const email_input = document.getElementById("email-input")
const password_input = document.getElementById("password-input")
const repassword_input = document.getElementById("repeat-password-input")
const error_msg = document.getElementById("error-msg")

form.addEventListener('submit', (e) => {

    let errors = []

    if(username_input){
        errors = getRegisterErrors(username_input.value, email_input.value, password_input.value, repassword_input.value)
    }
    else{
        errors = getLoginErrors(email_input.value, password_input.value)
    }

    if(errors.length > 0){
        e.preventDefault()
        error_msg.innerText  = errors.join(". ")
    }
})

function getLoginErrors(email, password){

    let errors = []

    if(email === '' || email == null){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }

    if(password === '' || password == null){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }

    return errors;
}

function getRegisterErrors(username, email, password, repeat_password){

    let errors = []


    if(username === '' || username == null){
        errors.push('Username is required')
        username_input.parentElement.classList.add('incorrect')
    }

    if(email === '' || email == null){
        errors.push('Email is required')
        email_input.parentElement.classList.add('incorrect')
    }

    if(password === '' || password == null){
        errors.push('Password is required')
        password_input.parentElement.classList.add('incorrect')
    }

    if(password.length < 8){
        errors.push("Password must have at least 8 characters")
        password_input.parentElement.classList.add('incorrect')
    }

    if(password !== repeat_password){
        errors.push("Password does not match repeated password")
        password_input.parentElement.classList.add('incorrect')
        repassword_input.parentElement.classList.add('incorrect')
    }

    return errors;

}

const allInputs = [username_input, email_input, password_input, repassword_input].filter(input => input != null)

allInputs.forEach(input => {
    input.addEventListener('input', () => {
        if(input.parentElement.classList.contains('incorrect')){
            input.parentElement.classList.remove('incorrect')
            error_msg.innerText = ""
        }
    })
})