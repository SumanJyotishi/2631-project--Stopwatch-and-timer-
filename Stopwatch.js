const display = document.querySelector(".display");
        const start = document.querySelector(".start");
        const stop = document.querySelector(".stop");
        const reset = document.querySelector(".reset");
        const laps = document.querySelector(".flag");
        const list = document.querySelector("ul");

        let millisecond = 0;
        let seconds = 0;
        let minutes = 0;
        let hour = 0;


        let flag = null;
        start.addEventListener("click", () => {

            if (flag != null) {
                return;
            }

            flag = setInterval(() => {
                millisecond++;
                if (millisecond == 100) {
                    seconds++;
                    millisecond = 0;
                }

                if (seconds == 60) {
                    minutes++;
                    seconds = 0;
                }

                if (minutes == 60) {
                    hour++;
                    minutes = 0;
                }

                updateTimer();

            }, 10)

        })

        stop.addEventListener("click", () => {
            clearInterval(flag);

            flag = null;
        })

        reset.addEventListener("click", () => {
            millisecond = 0;
            seconds = 0;
            minutes = 0;
            hour = 0;
            clearInterval(flag);
            flag = null;
            list.innerText="";
            updateTimer();
        })


        laps.addEventListener("click", () => {
            if (display.innerText == "00:00:00:00") {
                return;
            }
            const li = document.createElement("li");

            li.innerText = display.innerText;

            list.append(li);
        })


        function updateTimer() {
            let h = hour < 10 ? "0" + hour : hour;
            let m = minutes < 10 ? "0" + minutes : minutes;
            let s = seconds < 10 ? "0" + seconds : seconds;
            let ms = millisecond < 10 ? "0" + millisecond : millisecond;

            display.innerText = `${h}:${m}:${s}:${ms}`
        }