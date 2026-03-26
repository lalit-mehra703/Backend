console.log(process.argv);

let args = process.argv;

for(let i = 2;i<args.length;i++){
    console.log("Good Morning :",args[i])
}