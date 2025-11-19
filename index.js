import express from 'express'

//Tavaline veebilehitseja päring
const tervitusCntrl = (request, response) => {
    const tervitusHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    </head>
    <body>
    <h3>Tere Maailm!</h3>
    <div>
    <img src="/mäed.jpg" alt="Mäed">
    </div>
    </body>
    </html>
    `
    
    response.send(tervitusHTML)
}

const apiHelloCntrl = (req, res) => {
    console.log(req.query)
    const hello = {
        message: 'Hello, World, aga eriti sina,' + req.query.name,
        details: 'we come in peace'
    }
    res.json(hello)
}

const app = express()
app.use('/', express.static('public'))

app.get('/tervitus', tervitusCntrl)
app.get('/api/hello', apiHelloCntrl)

app.listen(8085)