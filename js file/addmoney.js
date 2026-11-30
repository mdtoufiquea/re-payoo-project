document.getElementById('money1').style.display = 'block';
document.getElementById('cashout').style.display = 'none';

document.getElementById('Add-money').addEventListener('click', function(){
    document.getElementById('money1').style.display = 'block';
    document.getElementById('cashout').style.display = 'none';
})

document.getElementById('Cashout1').addEventListener('click', function(){
    document.getElementById('cashout').style.display = 'block';
    document.getElementById('money1').style.display = 'none';
})

document.getElementById('add-money').addEventListener('click', function(){
    const amount = document.getElementById('Amount').value;
    const balance = document.getElementById('main-balance').innerText;
    const convertedAmount = parseFloat(amount);
    const convertedBalance = parseFloat(balance);
    const number = document.getElementById('number-input').value;
    const pin = document.getElementById('pin-input').value;
   const convertedNumber = parseFloat(number);
   const convertedPin = parseInt(pin);
   if(number.length === 11){
    
    if(convertedPin === 1234){
        const sum = convertedAmount + convertedBalance;
        document.getElementById('main-balance').innerText = sum;

    }
    else{
        alert('Your pin invalid')
    }
   }
   else{
    alert('Your number invalid');
   }

    
})





