const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const http = require('http');
const  {Server} = require("socket.io");
const yargs = require('yargs');

const mainRouter  = require("./routes/main.router");


const { hideBin } = require('yargs/helpers');
const { initRepo } = require('./controllers/init')
const { addRepo } = require('./controllers/add')
const { pullRepo } = require('./controllers/pull')
const { pushRepo } = require('./controllers/push')
const { revertRepo } = require('./controllers/revert')
const { commitRepo } = require('./controllers/commit')
 
dotenv.config();
yargs(hideBin(process.argv))
.command("init",
     "initalise a new reposite", 
     {}, 
     initRepo
    )

.command("add <file>",
         "Add a file to the repository ",
        (yargs) =>{
            yargs.positional("file",{
                describe:"File to add to staging area",
                type:"string" 
            });
        }, (argv)=>{
            addRepo(argv.file);
        })
        .command(
            "commit <message>",
            "commit the staged files",
            (yargs) =>{
                yargs.positional("message",{
                    describe:"Commit message",
                    type:"string"
                });
            },
           (argv)=>{
            commitRepo(argv.message);
        }
        )
        .command(
  "push",
  "push commits to S3",
  () => {}, 
  () => {
    pushRepo();
  }
)
.command(
    "pull",
    "Pull the repo from s3", 
    ()=>{},
    ()=>{
        console.log("the pull is triggered")
        pullRepo();
    }
)
.command(
    "revert <commitID>",
    "Revert  a specific commit", 
    (yargs)=>{
        yargs.positional("commitID",{
            describe: "Commit ID to revert to",
            type:"string",
        });
    },
    (argv) => {
        console.log("the revert is triggered");
        revertRepo(argv.commitID); 
    }
    
)
.command(
"start",
"starting the server malik...",
{},
startServer
)
    .demandCommand(1, "You need atleast one command ").help().parse();



function startServer(){
    console.log("Server logic called");
    const app = express();
    const port = process.env.PORT || 3000;

    app.use(bodyParser.json());
    app.use(express.json());

    const mongoURI = process.env.MONGODB_URI;

    mongoose
    .connect(mongoURI)
    .then(()=> console.log("MongoDb is connected"))
    .catch((err)=>console.error("Unable to connect: ", err));

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));  
 app.use(mainRouter);

    // app.get("/",(req,res) =>{
    //     res.send("Welcome");
    // })

    let user = "test";

    const httpServer  = http.createServer(app);
   const io = new Server(httpServer, {
    cors: {
        origin: process.env.CLIENT_URL || "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true,
    },
});

    io.on("connection", (socket)=>{
        socket.on("joinRoom",(userId)=>{
            user = userId;
            console.log("=====");
            console.log(user);
            console.log("=====");
socket.join(userId);

        })
    })

    const db = mongoose.connection;
    db.once("open",async () =>{
        console.log("CRUD Is called");
        // crud operations
    });

    httpServer.listen(port, ()=>{
        console.log(`server is running on PORT ${port}`)
    });
}
