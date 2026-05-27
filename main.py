from fastapi import FastAPI, Form
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
def home():
    return FileResponse("static/index.html")


# 🔵 GET VERSIONE
@app.get("/totale")
def totale_get(prezzo: float, quantita: int):

    if prezzo <= 0 or quantita <= 0:
        return {"totale": -1}

    totale = prezzo * quantita

    return {"totale": totale, "metodo": "GET"}


# 🟢 POST VERSIONE
@app.post("/totale2")
def totale_post(prezzo: float = Form(...), quantita: int = Form(...)):

    if prezzo <= 0 or quantita <= 0:
        return {"totale": -1}

    totale = prezzo * quantita

    return {"totale": totale, "metodo": "POST"}