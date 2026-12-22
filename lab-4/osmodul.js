const os = require('os')
// console.log(os)

console.log("OS name : ",os.type())
console.log("OS Release name : ",os.release())
console.log("Platform : ",os.platform())
console.log("Architecture : ",os.arch())


function convertToGB(bytes){
    return(bytes/(1024*1024*1024)).toFixed(2)
}
console.log("Total Memory (GB) : ",convertToGB(os.totalmem()))
console.log("Free Memory (GB) : ",convertToGB(os.freemem()))

console.log("User Details : ",os.userInfo())

const upTimeSec = os.uptime()
const upTimeHours = (upTimeSec / 3600).toFixed(2)
console.log("UpTimeSec in second : ",upTimeSec)
console.log("UpTimeHours in hours : ",upTimeHours)
 //10
const cpus = os.cpus()
console.log("Number of cores : ",cpus.length)
cpus.forEach((core,index)=>{
    console.log(`Core ${index+1} model : `,core.model)
})
const network = os.networkInterfaces()
console.log("Network Interfaces : ",network)