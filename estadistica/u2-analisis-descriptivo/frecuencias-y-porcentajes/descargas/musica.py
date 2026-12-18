# Género musical favorito: gráfico de barras (datos de ejemplo, n = 80)
import pandas as pd
import matplotlib.pyplot as plt
musica = pd.read_csv("musica.csv")
musica["genero"].value_counts().plot.barh()   # barras horizontales, ya ordenadas
plt.show()
