const express = require('express')
const expressProxy = require('express-http-proxy');
const app = express()
const port = 3000

app.use('/user', expressProxy('http://localhost:3001'));
app.use('/captain', expressProxy('http://localhost:3002'));
app.use('/rides', expressProxy('http://localhost:3003'));


app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))