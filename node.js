//create server 
const http= require("http");
const fs = require("fs")
const homePg= fs.readFileSync("./templates/index.html","utf-8")
const productList= fs.readFileSync("./templates/productList.html", "utf-8")
const data= JSON.parse(fs.readFileSync("./templates/data/data.json","utf-8"));
const productDetail= fs.readFileSync("./templates/productDetail.html", "utf-8");
const url = require("url");
const user = require("./module/user.js")
const replaceData = require("./module/replaceData.js")
console.log(replaceData)
const userEmitter = new user();
// creating a constom node event driven art
userEmitter.on("userCreated" , (id,email)=>{
    console.log(` new user  create with ${id} and email: ${email}`)
})
userEmitter.emit("userCreated", 101,"ekwueme@gmail.com")
const server = http.createServer()
server.on("request",(request,response)=>{
 console.log("new request")
    
     const {query , pathname }=url.parse(request.url,true);
     const path=pathname.toLocaleLowerCase();
     
    const respHead={
        "Content-Type":"text/html",
        "my-custom":"helooo"
    };
      
    

    if(path==="/" || request.url.toLocaleLowerCase()==="/home"){
        response.writeHead(200,respHead)
        response.end(homePg)
    }
   else if (path ==="/about" ) {
        response.writeHead(200,respHead)
        response.end(homePg.replace("{{%CONTENT%}}",productList))
    } 
    else if (path ==="/product" ) {
       
        if (!query.id) {
             const productListArray = data.map(productData=>{
           return replaceData(productList,productData)

        }
        ) 
             response.writeHead(200,{"Content-Type":"text/html"})
            const html= homePg.replace("{{%CONTENT%}}",productListArray.join(","))
             response.end(html)
        } else {
              const productListArray = replaceData(productDetail,data[Number(query.id)])
             response.writeHead(200,{"Content-Type":"text/html"})
             const html= homePg.replace("{{%CONTENT%}}",productListArray)
              response.end(html)
            
           
            
        }
       
       
     
    } 
         
    else {
        response.writeHead(404,respHead)
        response.end("404 : page not found")
    }
})

 //starting server
 server.listen(8000,"127.0.0.1",()=> {
    console.log("server started")

 })