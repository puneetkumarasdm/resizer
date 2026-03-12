function uploadFiles(){

const files = document.getElementById("files").files;

const formData = new FormData();

for(let i=0;i<files.length;i++){

formData.append("files",files[i])

}

fetch("/upload",{

method:"POST",
body:formData

})
.then(res=>res.json())
.then(data=>{

document.getElementById("download").innerHTML=
`<a href="${data.download}">Download ZIP</a>`

})

}