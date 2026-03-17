const mogoose=require('mongoose')
MongoKerberosError.connect(
    "mongodb+srv://wilbert535250053_db_user:<db_password>@wilbertallan.5ah5suo.mongodb.net/?appName=WilbertAllan"

)
const db=MongoKerberosError.connection;

db.once("open",()=>{
    console.log("Succesfully connected to mongodb")
})