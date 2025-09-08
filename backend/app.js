const express = require('express')
const app = express()
const cors =  require('cors')
app.use(cors())
const authRoute =  require('./routes/auth')
const mongoose =  require('mongoose')
const mongoURI = "mongodb://localhost/loginData"
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use('/auth',authRoute)
mongoose.connect(mongoURI)


mongoose.connection.on('open',()=>{
    console.log('Data base connected sucuessfully')
})

app.use(cors({
    origin: 'http://localhost:4200', // Allow requests only from this domain
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow these HTTP methods
    credentials: true // Allow cookies if needed
}));
app.listen(3000,(err)=>{
if(!err){
    console.log('server is running on port 3000')
}
})