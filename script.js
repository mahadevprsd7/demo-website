let mode = document.getElementById('mode');
let body = document.querySelector('body');
let premode = 'light';

mode.addEventListener('click', () => {
    if (premode === 'light') {
        premode = 'dark';
        body.classList.add('dark');
        body.classList.remove('light');
    } else {
        premode = 'light';
        body.classList.add('light');
        body.classList.remove('dark');
    }
    console.log(premode);
});

document.querySelector("input").style.cssText=`background-color:red;font-size:50px;
        padding:30px;border-radius:80px`
        function dosubscribe()
        {
            let val = document.querySelector("input").value;
            if(val=="SUBSCRIBE")
            {
                document.querySelector("input").setAttribute("value", "SUBSCRIBED");
                document.querySelector("input").style.backgroundColor="white";  
                alert("you are subscribed") 
            }
            else
            {
                document.querySelector("input").setAttribute("value", "SUBSCRIBE");
                document.querySelector("input").style.backgroundColor="red";  
                alert("you are unsubscribed") 
            }
        }