# Consulta psicológica: sesiones asistidas (datos de ejemplo, n = 120)
import pandas as pd
import matplotlib.pyplot as plt
consulta = pd.read_csv("consulta.csv")

# Las medidas de dispersión (en pandas, var y std dividen por N - 1)
print(consulta["sesiones"].max() - consulta["sesiones"].min())   # el rango: máximo menos mínimo
print(consulta["sesiones"].var())
print(consulta["sesiones"].std())
print(consulta["sesiones"].std() / consulta["sesiones"].mean() * 100)   # el coeficiente de variación, en %

# El histograma, con la media y una DE a cada lado
m = consulta["sesiones"].mean()
s = consulta["sesiones"].std()
plt.hist(consulta["sesiones"])
for x in (m - s, m, m + s):
    plt.axvline(x)
plt.show()

# Por grupos
print(consulta.groupby("diagnostico")["sesiones"].std())

# Histogramas por grupo, con el mismo eje
consulta.hist(column="sesiones", by="diagnostico", sharex=True, layout=(3, 1))
plt.show()
