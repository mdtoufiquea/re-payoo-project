document.getElementById('login-btn').addEventListener('click', function(event){
    event.preventDefault()
    const number = document.getElementById('number-input').value;
    const pin = document.getElementById('pin-input').value;
   const convertedNumber = parseFloat(number);
   const convertedPin = parseInt(pin);

   if(number.length === 11){
    
    if(convertedPin === 1234){
        window.location.href = './main.html';
    }
    else{
        alert('Your pin invalid')
    }
   }
   else{
    alert('Your number invalid');
   }
   
})