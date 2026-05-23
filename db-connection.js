const mysql=require('mysql2');
const connection=mysql.createConnection({
    host :'localhost',
    user :'root',
    password :'sat2002',
    database:'testdb'
})

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("connection has been created");


    const creationQuery=`create table if NOT EXISTS students(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    email VARCHAR(50))`

connection.execute(creationQuery,(err)=>{
    if(err){
        console.log(err);
        connection.end();
        return;
    }
    console.log("table has been created");

})
})
module.exports = connection;