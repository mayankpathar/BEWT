const path = require('path')
const { compileFunction } = require('vm')
console.log("current working directory name : ", __dirname)
console.log("current working flie name : ", __filename)
console.log("directory name : ", path.dirname(__filename))
console.log("base name : ", path.basename(__filename))
console.log("extention name : ", path.extname(__filename))

const answer = path.join("user", "arjun", "documents", "project")
console.log("path is :", answer)

const wrongpath = "//folder//subfolder////file.txt"
const cleanpath = path.normalize(wrongpath)
console.log("Clear path is : ", cleanpath)

// 4
//const givenpath = "E:\\TA\\BEWT\\lab_4\\folder\\subfolder\\app.js";
const givenpath = "../folder/app.js";
const checkpath = path.isAbsolute(givenpath)
if (checkpath) {
    console.log("given path is absolute")
} else {
    console.log("given path is relative")
}

const Resolvedpath =path.resolve("foldar","sudfolder","app.js")
console.log("resolved path is :",Resolvedpath)

const Relativepath=  path.relative('/user1/home/collage/path.js','/user2/home/collage/path.js')
console.log("Relative path is : ",Relativepath)