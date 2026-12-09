document.querySelector('.bmiForm').addEventListener('submit', function(e){
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);

    if(Number.isNaN(height) || Number.isNaN(weight) || height <=0 || weight <=0){
        document.querySelector('#result').textContent = `Please enter valid weight and height`;
    }
    else{
        const bmi = (weight/(height/100)**2).toFixed(2);
        document.querySelector('#result').textContent = `Your BMI is: ${bmi}`;
    }
    

});