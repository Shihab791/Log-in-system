document.getElementById('btn-cash-out').addEventListener('click',function(event){
        event.preventDefault();
        const cashOut= document.getElementById('input-cash-out-money').value;
        const cashOutNumber = parseFloat(cashOut);
        const pinNumber= document.getElementById('input-pin-number-cash-out') .value;
        if(pinNumber== '1234'){
            console.log('Successfully Cash out');
            const balance= document.getElementById('acc-balance').innerText;
            const balanceNumber= parseFloat(balance);
            const newBalance= balanceNumber - cashOutNumber;
            document.getElementById('acc-balance').innerText = newBalance;
        }
        else{
            alert('Faild to cashout')
        }
})