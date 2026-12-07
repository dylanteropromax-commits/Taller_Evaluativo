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





