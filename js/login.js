document.getElementById('btn-login').addEventListener('click',function(event){
    event.preventDefault();
    const phoneNumber=document.getElementById('phone-number').value;
    const passWord=document.getElementById('password-number').value;
    console.log(phoneNumber, passWord);
    if(phoneNumber==='018' && passWord==='123'){
        console.log('you are login');
        window.location.href='./home.html';
    }
    else{
        alert('Wrong phone number or password');
    }

})