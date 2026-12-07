const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))

app.use(express.urlencoded({extended: false}))

app.use(express.static('public'))


app.get('/', (req, res) => {
  res.render('home.ejs')
})
app.get('/fruits/new', (req, res) => {
  res.render('fruits/new.ejs')

})
app.post('/fruits', (req, res) => {
    console.log(req.body.message)
})


app.listen(3000, () => {
    console.log('Listening to port 3000')
})