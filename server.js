const express = require('express')
const morgan = require('morgan')
const methodOverride = require('method-override')
const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const Fruit = require('./models/fruit.js')

//mongoose/mongodb connection
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', () =>{
  console.log(`Connected to MongoDB ${mongoose.connection.name}`)
})
const app = express()



// Set EJS as the view engine
app.set('view engine', 'ejs');

app.use(morgan('dev'))

app.use(express.urlencoded({extended: false}))

app.use(express.static('public'))

app.use(methodOverride('_method'))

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

// Helper function to convert isReadyToEat value
function convertIsReadyToEat(body) {
  body.isReadyToEat = body.isReadyToEat === 'on';
}

app.post('/fruits', async (req, res) => {
  convertIsReadyToEat(req.body);
  await Fruit.create(req.body)
  res.redirect('/fruits');
});
 

app.get('/fruits', async (req, res) => {
  const allFruits = await Fruit.find({})
  console.log(allFruits)
  res.render('fruits/index.ejs', { fruits: allFruits })
})

app.get('/fruits/:fruitId', async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId)
  console.log('req.params: ', req.params.fruitId)
  console.log('foundFruit: ',foundFruit)
  res.render('fruits/show.ejs', {
    fruit: foundFruit
  })
})
app.delete('/fruits/:fruitId', async(req, res) =>{
   
   await Fruit.findByIdAndDelete(req.params.fruitId)
  res.redirect('/fruits')
})

app.get('/fruits/:fruitId/edit', async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId)
  res.render('fruits/edit.ejs', { fruit: foundFruit })
})

app.put('/fruits/:fruitId', async (req, res) => {
  convertIsReadyToEat(req.body);
  console.log(req.body)
  await Fruit.findByIdAndUpdate(req.params.fruitId, req.body, { new: true })
  res.redirect(`/fruits/${req.params.fruitId}`)
})

app.listen(3000, () => {
    console.log('Listening to port 3000')
})