//  a function remembers variables from its  
function clouser(){
    let count=0;
     function inner(){
        count++;
        console.log(count);
     }
     return inner;
    

}

 const fn= clouser();
    fn();
    fn();
    fn();


    