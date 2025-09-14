const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Velle@1407r',
    database:'wtproject',
    connectionLimit:10
})

module.exports = pool