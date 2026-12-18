# Mascota en casa: tabla de frecuencias (datos de ejemplo, n = 80)
import pandas as pd
mascotas = pd.read_csv("mascotas.csv")
print(mascotas["mascota"].value_counts())   # ya sale de la más a la menos frecuente
