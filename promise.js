 function getData(callback) {
    setTimeout(() => {
        callback('Data received');
    }, 1000);   
}

// Using callback
getData((data) => {
    console.log(data);
});

 const promise= new Promise((resolve, reject)=>{
    let success=false;
    if(success){
         resolve('Promise resolved successfully');
    } 
    else {
        reject('Promise rejected');
    }
 })


  promise.then((message)=>{
    console.log(message);
 }  
    ).catch((error)=>{      
    console.error(error);
    });



     async function fetchData() {
    try {
        const data = await new Promise((resolve) => {
            setTimeout(() => {
                resolve('Data fetched   successfully');
            }, 1000);
        }); 
        console.log(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }   
}

fetchData();