import app from "./src/app/app.js"
import {connectDB} from "./src/config/db.js"



connectDB()



app.listen(3500,()=>{
    console.log("server start ho gya")
})