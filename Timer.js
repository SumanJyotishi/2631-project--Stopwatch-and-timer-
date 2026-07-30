const display = document.querySelector(".display");
        const start = document.querySelector(".start");
        const pause = document.querySelector(".pause");
        const reset = document.querySelector(".reset");
        const progressbar =document.querySelector(".progressbar")

        let flag=null;
        let time = 60;

        start.addEventListener("click",()=>{
            if(flag!=null){
                return;
            }

            flag = setInterval(()=>{
                time--;
                if(time==0){
                    clearInterval(flag);
                    flag=null;
                }

                updateDisplay();
            },1000);

        })

        pause.addEventListener("click",()=>{
            clearInterval(flag);
            flag=null;
        })

        reset.addEventListener("click",()=>{
            clearInterval(flag);
            flag=null;
            time=60;
            updateDisplay();
        })



        function updateDisplay(){
                let minutes= Math.floor(time/60);
                let seconds = time%60;

                let percent = (time/60)*100;

                progressbar.style.width=`${percent}%`


                display.innerText = `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
            }