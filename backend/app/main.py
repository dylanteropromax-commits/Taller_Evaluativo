from fastapi import FastAPI

from .db import conectar
from .schemas import LoteNuevo

app = FastAPI()


@app.get("/lotes")
def obtener_lotes():
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            cursor.execute("SELECT id, nombre, m2 FROM lotes ORDER BY id")
            return cursor.fetchall()


@app.post("/lotes")
def crear_lote(lote: LoteNuevo):
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            cursor.execute(
                "INSERT INTO lotes (nombre, m2) VALUES (%s, %s)",
                (lote.nombre, lote.m2),
            )
        conexion.commit()
    return {"mensaje": "Se ha creado un nuevo lote"}

@app.delete("/lotes/{lote_id}")
def eliminar_lote(lote_id: int):
    with conectar() as conexion:
        with conexion.cursor() as cursor:
            cursor.execute("DELETE FROM lotes WHERE id = %s", (lote_id,))
        conexion.commit()
    return {"mensaje": "Lote eliminado"}


