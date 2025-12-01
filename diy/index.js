



const parent = document.querySelectorAll('.root');



parent.forEach((e,index) => {
   
    const acc = e.querySelector('.accordian-content');
    const btn = e.querySelector('.toggle');

    acc.textContent = `Accordian no. : ${index+1}`;
    
    btn.addEventListener( "click", function() {
        

        acc.classList.toggle("show");

        btn.textContent = acc.classList.contains('show')? "-":"+";
    });
});







