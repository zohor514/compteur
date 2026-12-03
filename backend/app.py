import socket
from flask import Flask, jsonify

app = Flask(__name__)
compteur = 0  # valeur gardée en mémoire


def reponse():
    return jsonify(valeur=compteur, backend=socket.gethostname())


@app.get("/api/compteur")
def lire():
    return reponse()


@app.post("/api/compteur")
def incrementer():
    global compteur
    compteur += 1
    return reponse()


@app.post("/api/compteur/raz")
def raz():
    global compteur
    compteur = 0
    return reponse()


@app.get("/api/sante")
def sante():
    return jsonify(statut="ok")