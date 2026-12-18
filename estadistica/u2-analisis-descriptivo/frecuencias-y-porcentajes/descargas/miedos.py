# Miedo más intenso según el sexo: tabla de contingencia (datos de ejemplo, N = 120)
import pandas as pd
pd.set_option("display.width", 120)   # para que la tabla no se corte
miedos = pd.read_csv("miedos.csv")
print(pd.crosstab(miedos["sexo"], miedos["miedo"]))                                  # las cuentas
print(pd.crosstab(miedos["sexo"], miedos["miedo"], normalize="index") * 100)         # porcentaje de fila
print(pd.crosstab(miedos["sexo"], miedos["miedo"], normalize="columns") * 100)       # porcentaje de columna
