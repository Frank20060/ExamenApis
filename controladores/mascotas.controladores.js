import { json } from "express";
import Mascota from "../model/modeloMAscota.js";

const data = [
  {
    id: 1,
    name: "Niko",
    type: "Dog",
    raze: "Shit zu",
    img: "",
  },
  {
    id: 2,
    name: "Gato",
    type: "Cat",
    raze: "Common cat",
    img: "",
  },
  {
    id: 3,
    name: "Peskao",
    type: "Fish",
    raze: "Gold Fish",
    img: "",
  },
  {
    id: 4,
    name: "Mbappe",
    type: "Tortuga",
    raze: "Tortuga terrestre",
    img: "",
  },
  {
    id: 5,
    name: "Dembelé",
    type: "Mosquito",
    raze: "Mosquito saharawi",
    img: "",
  },
];

const mascotas = async (req, res) => {
  try {
    const mascotas = await Mascota.find();
    res.status(201).json({ mascotas, total: mascotas.length });
  } catch {
    res.status(400).json({ mensaje: "Error al mostrar todo" });
  }
};

const mascotaId = async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.id);
    if (!mascota) {
      return res.status(404).json({ mensaje: "Mascota no encontrada" });
    }
    res.status(201).json(mascota);
  } catch (err) {
    console.log(err);
    res.status(400).json({ mensaje: "Error al mostrar por id" });
  }
};

//// Tamo en mongo
const crearMascota = async (req, res) => {
  try {
    // Da undefined
    console.log(req.body);
    const nuevo = await Mascota.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    console.log(err);
    res.status(400).json({ message: "Mascota no se ha podido crear" });
  }
};

const updateMascota = async (req, res) => {
  try {
    const actualizado = await Mascota.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );
    if (!actualizado) {
      return res.status(404).json({ mensaje: "Mascota no encontrada" });
    }
    res.status(200).json(actualizado);
  } catch (err) {
    res.status(400).json({ mensaje: "Error al actualizar la mascota" });
  }
};

const deleteMascota = async (req, res) => {
  try {
    const eliminado = await Mascota.findByIdAndDelete(req.params.id);
    if (!eliminado) {
      return res.status(404).json({ mensaje: "Mascota no encontrada" });
    }
    return res.status(201).json({ mensaje: "Se ha eliminado correctamente" });
  } catch (err) {
    res.status(400).json({ mensaje: "Error al eliminar la mascota" });
  }
};

export { mascotas, mascotaId, crearMascota, updateMascota, deleteMascota };
