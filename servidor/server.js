const express = require("express")
const clubes = require("../dados.json")

const mostrarClubes = (req, res) => {
    calcularDados()
    res.send(clubes)
}

const novoClube = (req, res) => {
    if (req.body) {
        res.send("Clube recebido, em análise")
        clubes.push(req.body)
    } else {
        res.send("Erro ao receber clube")
    }
}

const calcularDados = () => {
    clubes.forEach(c => {
        c.jogos = c.vitorias + c.empates + c.derrotas
        c.pontos = (c.vitorias * 3) + (c.empates * 1)
    })
}

const app = express()

app.use(express.urlencoded({ extended: true }))

const porta = 3000

app.post("/", novoClube)
app.get("/", mostrarClubes)

app.listen(porta, () => {
    console.log(`Clubes: http://127.0.0.1:5500/cliente/`)
    console.log(`Servidor: http://127.0.0.1:${porta}`)
})