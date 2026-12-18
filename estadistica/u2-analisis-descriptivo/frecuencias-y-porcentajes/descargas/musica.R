# Género musical favorito: gráfico de barras (datos de ejemplo, n = 80)
musica <- read.csv("musica.csv")
barplot(table(musica$genero))                                    # por defecto: orden alfabético
barplot(sort(table(musica$genero), decreasing = TRUE))           # de mayor a menor
