# Consulta psicológica: sesiones asistidas (datos de ejemplo, n = 120)
import pandas as pd
import matplotlib.pyplot as plt
consulta = pd.read_csv("consulta.csv")

# Las tres medidas
print(consulta["sesiones"].mean())
print(consulta["sesiones"].median())
print(consulta["sesiones"].mode())

# Por grupos
print(consulta.groupby("diagnostico")["sesiones"].agg(["mean", "median"]))

# Gráficos
consulta["sesiones"].plot.hist()
plt.axvline(consulta["sesiones"].mean())
plt.axvline(consulta["sesiones"].median(), linestyle="--")
plt.show()
consulta.groupby("diagnostico")["sesiones"].mean().plot.bar()
plt.show()
