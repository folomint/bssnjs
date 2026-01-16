
function generate() {
let link = document.getElementById("link").value;
let count = document.getElementById("count").value;
let container = document.getElementById("videos");
container.innerHTML = "";
for(let i=0;i<count;i++){
container.innerHTML += `<iframe src="${link}embed" width="320" height="400" allowfullscreen></iframe>`;
}
}
