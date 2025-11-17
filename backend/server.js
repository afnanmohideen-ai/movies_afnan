const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.use(express.json())

const movies = [
  { title: 'Interstellar', genre: 'Sci-Fi, Adventure', why: 'Mind bending story.' },
  { title: 'Dark Knight', genre: 'Action, Crime', why: 'Best Joker.' },
  { title: 'La La Land', genre: 'Romance, Musical', why: 'Beautiful music.'},
  { title: 'Infinity War', genre: 'Action, Sci-Fi', why: 'Epic crossover.'}
]

const preferences = {
  genres: "Sci-Fi, Action",
  actor: "Christian Bale",
  habit: "Weekend binge-watcher"
}

app.get('/api/movies', (req,res)=>res.json(movies))
app.get('/api/preferences',(req,res)=>res.json(preferences))

app.listen(5000, ()=> console.log('Backend running on 5000'))
