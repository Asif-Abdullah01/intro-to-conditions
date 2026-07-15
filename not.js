const isLoggedIn = false;

if (!isLoggedIn) {
    console.log('LOGIN KOROO')
}
else {
    console.log('Welcome')
}

// falsy value: 0, empty string

// truthy value: 1 ,-5


const number = -1000;

if(!!number) {
    console.log('Truthy value')
}
else {
    console.log('falsy value')
}