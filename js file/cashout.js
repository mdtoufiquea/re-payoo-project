 document.getElementById('cashout-btn').addEventListener('click', function(){
    const number1 = document.getElementById('number').value;
    const pin1 = document.getElementById('pin').value;
    const amount1 = document.getElementById('amount1').value;
    const balance1 = document.getElementById('main-balance').innerText;
    const convertedNumber1 = parseFloat(number1);
    const convertedPin1 = parseFloat(pin1);
    const convertedAmount1 = parseFloat(amount1);
    const convertedBalance1 = parseFloat(balance1);
    if(number1.length === 11){
       if(convertedPin1 === 1234){
        const cashout2 = convertedBalance1 - convertedAmount1;
        document.getElementById('main-balance').innerText = cashout2;
       }
       else{
        alert('Your pin invalid')
       }
    }
    else{
        alert('Your number invalid')
    }
    
 })
 