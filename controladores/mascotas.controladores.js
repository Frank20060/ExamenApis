
const data = [
    {
        id:1,
        name:"Niko",
        type:"Dog", 
        raze:"Shit zu",
        img:""
    },
    {
        id:2,
        name:"Gato",
        type:"Cat", 
        raze:"Common cat",
        img:""
    },
    {
        id:3,
        name:"Peskao",
        type:"Fish", 
        raze:"Gold Fish",
        img:""
    },
    {
        id:4,
        name:"Mbappe",
        type:"Tortuga", 
        raze:"Tortuga terrestre",
        img:""
    },
    {
        id:5,
        name:"Dembelé",
        type:"Mosquito", 
        raze:"Mosquito saharawi",
        img:""
    }
]


const mascotas = (req, res) => {
    res.json(data)
}

const mascotaId = (req, res) => {
    const id = parseInt(req.params.id)
    const mascota = data.find(m => m.id === id)
    
    if (mascota) {
        res.json(mascota)
    } else {
        res.status(404).json({ message: "Mascota no encontrada" })
    }
}

export { mascotas, mascotaId }
