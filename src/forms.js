const handleFillCountry = _.debounce((ev) => {
    // only show matched events

    const node = ev.target.parentNode.getElementsByClassName('search-box')[0]
    node.style.display = 'initial'
    node.innerHTML = ''

    let inputText = ev.target.value.toLowerCase()
    console.log(`search for ${inputText}`);

    for (let country of countryList) {
        let row = document.createElement('div')
        row.innerText = country
        row.onclick = selectCountry

        node.appendChild(row)
    }
  }, 300);

//
  function validateName(event){
    const name = event.target.value.trim();
    console.log('validate name:' + name);
      
    const Valid = name.length > 8;
    if (Valid) {
        showElementWithClassName(event.target,'valid-feedback');
        hideElementWithClassName(event.target,'invalid-feedback');

    } else {
        hideElementWithClassName(event.target,'valid-feedback');
        showElementWithClassName(event.target,'invalid-feedback');
    }
    return Valid;
}





function validatePassword(event) {
    // password should be at least 8 of length
    // should contains at least one lower letter
    // should contains at least one capital letter
    // should contains at least one number
    // otherwise, password is invalid
    const password = event.target.value
    const Mayusculas = /[A-Z]/.test(password);
    const Minusculas = /[a-z]/.test(password);
    const Numeros = /[0-9]/.test(password);
    console.log('validate name:' + password);
      
    const passwordBien = password.length > 8 && Mayusculas && Minusculas && Numeros;
    if (passwordBien) {
        showElementWithClassName(event.target,'valid-feedback');
        hideElementWithClassName(event.target,'invalid-feedback');

    } else {
        hideElementWithClassName(event.target,'valid-feedback');
        showElementWithClassName(event.target,'invalid-feedback');
    }
    return passwordBien;

}

function validateEmail(event) {
    const email = event.target.value
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const EmailBien = regex.test(email);
    console.log('validate email:' + email);
      
    
    if (EmailBien) {
        showElementWithClassName(event.target,'valid-feedback');
        hideElementWithClassName(event.target,'invalid-feedback');

    } else {
        hideElementWithClassName(event.target,'valid-feedback');
        showElementWithClassName(event.target,'invalid-feedback');
    }
    return EmailBien;
   
}



// general register
function register(event) {
    // check if name is fullfiled
    // check if email is fullfiled
    // check if password is fullfiled
    // check if gender is selected
    // check if checkbox with "I confirm that all data are correct" is checked

    const registro = event.target.value
    const email =  email.length > 8

    const password =  /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);

    const country  = event.target.value
    const registroCorrecto = email && password && country;
    console.log('validate registro:' + registro);
    if (registroCorrecto) {
        showElementWithClassName(event.target,'valid-feedback');
        hideElementWithClassName(event.target,'invalid-feedback');
    } else {
        hideElementWithClassName(event.target,'valid-feedback');
        showElementWithClassName(event.target,'invalid-feedback');
    } 
   
   
    // then, send a POST to localhost:3000/register with all the data in the body as a JSON
    fetch('http://localhost:3000/', {
        method: 'POST',
        body: JSON.stringify({
            'name': 'sample'
        }),
        headers: {
            'Content-type': 'application/json'
        },
    })
    event.preventDefault();
    return registroCorrecto;
}

// utility functions
function showElementWithClassName(node, className) {
    node.parentNode.getElementsByClassName(className)[0].style.display = 'initial'
}
function hideElementWithClassName(node, className) {
    node.parentNode.getElementsByClassName(className)[0].style.display = 'none'
}
function selectCountry(event) {
    console.log(event);
    document.forms[0].country.value = event.target.innerText

    const node = document.getElementsByClassName('search-box')[0]
    node.style.display = 'none'
    node.innerHTML = ''
}

function init() {
    let items = document.getElementsByClassName('valid-feedback')
    for (const item of items) {
        item.style.display = 'none'
    }
    items = document.getElementsByClassName('invalid-feedback')
    for (const item of items) {
        item.style.display = 'none'
    }

    document.getElementsByClassName('search-box')[0].style.display = 'none'
}

init()