const gameContainer = document.querySelector(".container"),
    userResults = document.querySelector(".user-images img"),
    cpuResults = document.querySelector(".cpu-images img"),
    Results = document.querySelector(".results"),
    OptionsImages = document.querySelectorAll(".option-image");

    OptionsImages.forEach ((image, index) => {
      image.addEventListener("click",(e)=>{
        image.classList.add("active");

            userResults.src=cpuResults.src="images/rock.png"

        OptionsImages.forEach ((images2,index2) => {
          index!==index2 && images2.classList.remove("active")
        });
        gameContainer.classList.add("start")
        let time=setTimeout(() => {
        gameContainer.classList.remove("start")

            let imagesrc=e.target.querySelector("img").src;
        userResults.src=imagesrc;
        
        let randomNumber=Math.floor(Math.random()*3)
        // console.log(randomNumber)
        let cpuImages=["images/rock.png","images/paper.png","images/scissors.png"]
        cpuResults.src = cpuImages[randomNumber]
        let cpuvalue=["R","P","S"][randomNumber]
            let uservalue=["R","P","S"][index]
         

        let outcomes={
            RR:"Draw",
            RP:"CPU",
            RS:"User",
            PP:"Draw",
            PR:"User",
            RS:"CPU",
            SS:"Draw",
            SR:"CPU",
            SP:"User",
            PS:"CPU",
            
        }
        let outcomesValue=outcomes[uservalue+cpuvalue]

        Results.textContent= uservalue===cpuvalue ? "MatchDraw" :`${outcomesValue} won!!`
        }, 2500);
      })
    })


    