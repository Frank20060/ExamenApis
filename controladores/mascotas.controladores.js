import { json } from "express"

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


//// No consigo que vaya me voy a mongo
const crearMascota = (req, res) =>{
    try{
        const { name, type, raze, img } = req.body
        const nnuevMascota = {
            id: data.length + 1,
            name,
            type,
            raze,
            img
        }
        data.push(nnuevMascota)
        res.status(201).json(data)
    }catch{
        res.status(400).json({ message: "Mascota no se ha podido crear" })
    }
}


const updateMascota = (req, res) =>{
    
}
const deleteMascota = (req, res) =>{
    
}

export { mascotas, mascotaId, crearMascota, updateMascota, deleteMascota }


