const passwordInputBox1 = document.getElementById('passwordInputBox1');
const passwordVisibityToggleBtn1 = document.getElementById('passwordVisibilityToggleBtn1');

passwordVisibityToggleBtn1.addEventListener('click', () => {
    if (passwordInputBox1.type === 'password') {
        passwordInputBox1.type = 'text';
        passwordVisibityToggleBtn1.innerHTML = '<i class="fa-regular fa-eye"></i>';
    } else {
        passwordInputBox1.type = 'password';
        passwordVisibityToggleBtn1.innerHTML = '<i class="fa-regular fa-eye-slash"></i>'
    }

})

const passwordInputBox2 = document.getElementById('passwordInputBox2');
const passwordVisibityToggleBtn2 = document.getElementById('passwordVisibilityToggleBtn2');

passwordVisibityToggleBtn2.addEventListener('click', () => {
    if (passwordInputBox2.type === 'password') {
        passwordInputBox2.type = 'text';
        passwordVisibityToggleBtn2.innerHTML = '<i class="fa-regular fa-eye"></i>';
    } else {
        passwordInputBox2.type = 'password';
        passwordVisibityToggleBtn2.innerHTML = '<i class="fa-regular fa-eye-slash"></i>'
    }

})