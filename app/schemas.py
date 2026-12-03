from pydantic import BaseModel


class LoteNuevo(BaseModel):
    id: int
    nombre: str
    m2: float