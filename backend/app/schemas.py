from pydantic import BaseModel


class LoteNuevo(BaseModel):
    nombre: str
    m2: float