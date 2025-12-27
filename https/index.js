const http =require("http");
const fs = require("fs");
const myserver = http.createServer((req, res)=>{
    const log= `${Date.now()}: ${req.url} new request recive\n`
      fs.appendFile('log.txt',log,(err,data) => {
       switch(req.url){
        case "/": 
        res.end("home page ")
        break;
        case "/about":
            res.end("iam anwesh mund")
            break;
        default:
            res.end("404 Not Found!!!!")
       }

      });
    
});

myserver.listen(8000,()=>{
    console.log("server ")
})