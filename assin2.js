/*1 function getcurrentpath() {
    console.log("file:",__filename);
    console.log("Dir:",__dirname);   
};
getcurrentpath();*/

/*2 const path = require("path");
function getFileName(filepath) {
    return path.basename(filepath);
}
console.log(getFileName(" /user/files/report.pdf "));
*/

/*3 const path = require("path");
function buildpath(fileinfo) {
    return path.format(fileinfo);
};
const file ={
     dir: "/folder",
     name: "app",
     ext: "js"
};
console.log(buildpath(file));
*/

 /*4 const path = require("path")
 function getExtention(filepath) {
    return path.extname(filepath);
    };
    console.log(getExtention("/docs/readme.md"));
    */

/*5 const path = require("path");
function getfileInfo(filepath) {
    const parsedpath = path.parse(filepath);

    return{
        Name: parsedpath.name,
        Ext: parsedpath.ext
    };
};
console.log(getfileInfo("/home/app/main.js"));
*/

/*6 const path = require("path");

function checkpath(filepath) {
    return path.isAbsolute(filepath);
};
console.log(checkpath("/home/user/file.txt "));
*/

/*7 const path = require("path");

function joinPath(...segments) {
    return path.join(...segments);
};
console.log(joinPath("src", "components", "App.js" ));
*/

/*8 const path = require("path");

function resolvePath(filePath) {
    return path.resolve(filePath);
}
console.log(resolvePath("./index.js"));
*/

/*9 const path = require ("path");
function joinTwoPaths(p1,p2) {
    return path.join(p1,p2);
}
console.log(joinTwoPaths(" /folder1"," folder2/file.txt "));*/

/*10 const fs = require("fs");
function deleteFile(filepath) {
    fs.unlink(filepath,(err)=>{
        if(err){
            console.log(err.massage);
            return;
        }
        console.log("the file is deleted");
        
    });
    
}
deleteFile("./file.txt");
*/

/*11 const fs = require("fs");
function createFolder(folderpath) {
    fs.mkdirSync(folderpath);
    console.log("success");
}
createFolder("./new-folder");
*/

/*12 const EventEmitter=require("events");
const myEmitter= new EventEmitter();

myEmitter.on("start",()=>{
    console.log("welcome event triggered");
    
})

myEmitter.emit("start")
*/

/*13 const EventEmitter = require("events");
const myEmitter = new EventEmitter();
myEmitter.on( "login", (username)=>{
    console.log('User logged in:',(username));
    
});
myEmitter.emit("login","Ahmed");
*/

 /*14 const fs = require("fs");
function readFile(filepath) {
    const content = fs.readFileSync(filepath,"utf8");
    console.log(content);
}
readFile("./notes.txt");
*/

/*15 const fs = require("fs");
function writeFileAsync(filepath,content) {
    fs.writeFile(filepath,content,(err)=>{
        if(err){
            console.log(err.message);
            return;
            
        }
        console.log("File saved successfully");
        
    });
}
writeFileAsync("./async.txt","Async save");
*/

 /*16 const fs =require("fs");

function pathExists(filePath) {
    return fs.existsSync(filePath);
}
console.log(pathExists("./notes.txt"));
*/

/*17 const os = require("os");

function getSystemInfo() {
    return{
        Platform:os.platform(),
        Arch: os.arch()
    };
}
console.log(getSystemInfo());
*/ 

/*18 const fs = require("fs");
function readChunks(filepath) {
    const readable = fs.createReadStream(filepath);
    readable.on("data",(chunk)=>{
        console.log(chunk.toString());
        
    })
}
readChunks("./big.txt"); 
*/

