
const express = require('express')
const app = express()
const cors = require('cors')

//middlewhere functions
const requestLogger = (request, response, next) =>{
    console.log('Method', request.method)
    console.log('Path', request.path)
    console.log('Body', request.body)
    console.log('---')
    next()
}

const unknownEndpoint = (request, response) => {
    response.status(404).json({error: "unknown endpoint"})
}
//json-parser for data received from post request
app.use(express.json())
app.use(requestLogger)
app.use(cors())
app.use(express.static('dist'))




let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  }
]


const generateId = () => {
    const maxId = notes.length > 0 ? Math.max(...notes.map(n => Number(n.id))) : 0
    return String(maxId+1)
}


/*-------------------------- requests----------------*/
app.get('/', (request, response) =>{
    response.send('<h1> Hello World!</h1>')
})

app.get('/api/notes', (request, response) =>{
    response.json(notes)
})

app.get('/api/notes/:id', (request, response) => {

    const id  = request.params.id
    const note = notes.find(note => note.id === id)

    if (note) { //note an undefined i.e., a note with id exist
        response.json(note)
    } else {
        response.status(404).send()
    }
})


//currently it does not check if the resource does not exists
app.delete('/api/notes/:id', (request, response) => {

    const id  = request.params.id
    notes = notes.filter(note => note.id !== id)

    response.status(204).send()
})

app.post('/api/notes', (request, response) => {
    const body = request.body
    //send error if the request does not have any content
    if(!body.content) {
        return response.status(400).json({
        error: 'content missing'})
    }

    const note = {
        content:body.content, 
        important: body.important || false,
        id: generateId(),
    }
    console.log("note content is:", note.content)
    notes = notes.concat(note)
    response.json(note)
})

app.use(unknownEndpoint)



//listening port
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

