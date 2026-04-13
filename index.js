import express from "express"

const app = express()


app.get("/", (req ,res) =>{
    response.send("Hopi Hari")
})

app.get("/produtos", (req ,res) =>{
    response.send("A mari e a maria vão para o hopi hari")
 })

app.listen (3000, () =>{
    console.log("OIIIIIIIIIIIII")
})