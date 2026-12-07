const express = require('express')
const morgan = require('morgan')
const app = express()

// Set EJS as the view engine
app.set('view engine', 'ejs');

app.use(morgan('dev'))

app.use(express.urlencoded({extended: false}))

app.use(express.static('public'))

const fruits = [];

app.get('/', (req, res) => {
  res.render('home.ejs')
})
app.get('/fruits/new', (req, res) => {
  res.render('fruits/new.ejs')

})
// app.post('/fruits', (req, res) => {
//     console.log(req.body)
// })

app.post('/fruits', (req, res) => {
  if (req.body.isReadyToEat === 'on') {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  fruits.push(req.body);
  res.redirect('/fruits');
});
 

app.get('/fruits', (req, res) => {
  res.render('fruits/index.ejs', { fruits: fruits })

})


app.listen(3000, () => {
    console.log('Listening to port 3000')
})