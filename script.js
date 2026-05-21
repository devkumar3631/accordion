let faqItems=document.querySelectorAll(".faq_item");

faqItems.forEach((element) => {
     let question=element.querySelector(".question");
     let answer=element.querySelector(".answer");
     let icon=element.querySelector(".dropdown");

    question.addEventListener("click",()=>{
        faqItems.forEach((otherItem)=>{
          const otherAnswer = otherItem.querySelector(".answer");
          const otherIcon = otherItem.querySelector(".dropdown");
        
           if(otherItem!=element)
           {
             otherIcon.classList.remove("rotate");
             otherAnswer.classList.remove("visible");
           }
        });
        
        icon.classList.toggle("rotate");
        answer.classList.toggle("visible");
    });
});


