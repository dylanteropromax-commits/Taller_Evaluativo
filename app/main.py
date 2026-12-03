from fastapi import FastAPI, HTTPException

from app.db import conectar
from app.schemas import LoteNuevo

app = FastAPI()


@app.get("/lotes")
def obtener_lotes():
    with conectar() as conexion:
        cursor=conexion.cursor()
        cursor.execute("SELECT * FROM lotes")
        return cursor.fetchall()




@app.post("/lotes")
def crear_lote(lote: LoteNuevo):
    with conectar() as conexion:
            cursor=conexion.cursor()
            cursor.execute("SELECT id, nombre, m2 * FROM lotes ORDER BY id")
            return cursor.fetchall()
    conexion.commit()
    return{"mensaje: Se ha creado un nuevo lote"}
   


@app.delete("/lotes/{id}")
def eliminar_lote(id: int):
    with conectar () as conexion: