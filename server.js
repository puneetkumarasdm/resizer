const express = require("express");
const multer = require("multer");
const archiver = require("archiver");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.static("public"));

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.array("files"), (req, res) => {

const zipName = "files_" + Date.now() + ".zip";
const zipPath = path.join(__dirname, "zips", zipName);

const output = fs.createWriteStream(zipPath);
const archive = archiver("zip");

archive.pipe(output);

req.files.forEach(file => {

archive.file(file.path,{name:file.originalname})

});

archive.finalize();

output.on("close", () => {

res.json({ download: "/download/" + zipName });

});

});

app.get("/download/:file",(req,res)=>{

const filePath = path.join(__dirname,"zips",req.params.file)

res.download(filePath)

})

app.listen(3000,()=>{

console.log("Server running on http://localhost:3000")

})