async function getfact()
{
let response= await fetch('https://meowfacts.herokuapp.com/');
//convert json to their own format
let finalrespone=await response.json();//object
document.getElementById('box').innerText=finalrespone.data[0];
console.log(finalrespone.data[0]);
}
/* creating a request in javascript fecth is a method to make the api request
expects two thing
1.API
2.request type by default get
fetch is not apart of the js provided by the runtime
in this first 4 th line will be excecuted first it will make the placeholder and waits for the process to complete //output:promise(pending)
to handle this use async/await 
the output will be in the json format(frontend(js) and backend object(java) may be different) to overcome this it uses a common language json
*/