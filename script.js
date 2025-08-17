let num= Math.floor(Math.random() *100);
let userinp=0
let count=0
let lastnum=0


function validateInput(value)
{
    
    if(value.length > 2)
    {
        alert('Enter value between 0 to 99')
        document.getElementById('inp').value=value.slice(0,value.length-1)
    }
    
    let pattern=/\D/
    if(pattern.test(value)){
        alert('Enter digits only')
        document.getElementById('inp').value=value.slice(0,value.length-1)
    }
}

function checkNumber()
{
    count++
    lastnum=userinp
    userinp=document.getElementById('inp').value
    if(userinp==num)
    {
        confirm('You won the game')
        window.location="index.html"
    }
    else
    {
        if(count<3)
        {
            confirm(`You have more ${3-count} chances to predict`)
            if(userinp>num)
            {
                if(lastnum>userinp)
                {
                    lastnum = 0
                    alert(`Hint: The number is in between ${lastnum} and ${userinp}`)
                }
                else{
                   alert(`Hint: The number is in between ${lastnum} and ${userinp}`) 
                }
                
            }
            if(userinp<num)
            {
                if(lastnum>num)
                {
                    alert(`Hint: The number is in between ${userinp} and ${lastnum}`)
                }
                else{
                    alert(`Hint: The number is in between ${userinp} and 100`)
                }
                  
            }
        }
        else if(count==3)
        {
            confirm(`Game over, the number was ${num}`)
            window.location="index.html"
        }   

    }
    
}