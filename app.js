function sendEmail() {
    var params = {
        enter : document.getElementById("enter").value,
    }
    const serviceID = "service_djozt5q" ;   
    const templateID = "template_tx0gbtc";

   emailjs.send(serviceID, templateID, params)
   .then (
    res => {
        document.getElementById("enter").value ="";
        console.log(res);
    })
    .catch((err) => console.log(err)); 
}

