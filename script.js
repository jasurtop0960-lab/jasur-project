//let form = document.getElementById("form")

//form.addEventListener("submit", (event)=>{
//    event.preventDefault()
//    let user = document.getElementById("login").value;
//    let password = document.getElementById("password").value;
//    let errorMessage = document.getElementById("errorMessage")  
//    
//    const userlogin = 'Jasur'
//    const userpassword = '1234'
//    console.log(userlogin)
//    console.log(userpassword)
//    
//    if(user === userlogin && password === userpassword){
//        window.location.href ='Private.html'
//    }else if(user === "" && password === ""){
//        errorMessage.textContent = 'Enter Password or Login'
//    }else{
//        errorMessage.textContent = 'Password or Login Incorrect'
//    }
//    
//})
 
//async function getData(){
//    const response = await fetch("https://fakestoreapi.com/products");
//    const data = await response.json();
//    console.log(data);
//    let userBox = document.getElementById("users");
//    data.map((product)=>{
//        let div = document.createElement("div");
//        div.innerHTML = `
//        <img src="${product.image}" width="100">
//        <h3>${product.title}</h3>
//        <p>${product.price}</p>
//        `
//        userBox.appendChild(div);
//        div.style.width="200px"
//        
//
//    })
//}
//getData()


var map = L.map('map').fitWorld();

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

var polygon = L.polygon([
    [45.59737408797423, 61.77452157306344],
    [45.20242846492399, 77.87011426222301],
    [35.837785470752046, 81.24499660027257],
    [36.69248243687651, 62.94275007469599],
    [47.44061685332762, -114.56151678590811],
    [83.50273870582208, -34.150922287501906],
    [-54.257575995562185, -68.8426852254652],
    [69.38386299809271, 175.86548338717589],
    [69.81278842962128, 25.220953646022668]
]).addTo(map);
var circle = L.circle([41.30008856525181, 69.24139358928728], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 500000000
}).addTo(map);

