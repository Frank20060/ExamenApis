import express from "express"

import { mascotas, mascotaId, crearMascota, updateMascota, deleteMascota } from "../controladores/mascotas.controladores.js"

const router = express.Router()



router.get("/", mascotas)

router.get("/:id", mascotaId)

router.post("/", crearMascota)

router.put("/:id", updateMascota)

router.delete("/:id", deleteMascota)

export default router
