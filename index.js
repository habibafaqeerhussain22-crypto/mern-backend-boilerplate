require('dotenv').config()

const express = require('express')
const app = express()


app.get('/', function(req, res) {
    res.send('Home page')
})

app.get('/about', function(req, res) {
    res.send('About page')
})

app.get('/contact', function(req, res) {
    res.send('Contact page')
})

app.get('/logout', function(req, res) {
    res.send('Logout ho to  gaye ha!')
})
app.listen(process.env.PORT, ()=> {
    console.log('Server chal raha hai')
})