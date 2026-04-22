import express from "express"

import { mascotas, mascotaId } from "../controladores/mascotas.controladores.js"

const router = express.Router()



router.get("/", mascotas)

router.get("/:id", mascotaId)

export default router
