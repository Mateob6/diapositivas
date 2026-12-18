# Mascota en casa: tabla de frecuencias (datos de ejemplo, n = 80)
mascotas <- read.csv("mascotas.csv")
table(mascotas$mascota)                            # por defecto: orden alfabético
sort(table(mascotas$mascota), decreasing = TRUE)   # de la más a la menos frecuente
