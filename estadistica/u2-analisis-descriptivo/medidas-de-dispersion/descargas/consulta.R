# Consulta psicológica: sesiones asistidas (datos de ejemplo, n = 120)
consulta <- read.csv("consulta.csv")

# Las medidas de dispersión (var y sd dividen por N - 1)
diff(range(consulta$sesiones))             # el rango: máximo menos mínimo
var(consulta$sesiones)
sd(consulta$sesiones)
sd(consulta$sesiones) / mean(consulta$sesiones) * 100   # el coeficiente de variación, en %

# El histograma, con la media y una DE a cada lado
m <- mean(consulta$sesiones)
s <- sd(consulta$sesiones)
hist(consulta$sesiones)
abline(v = c(m - s, m, m + s))

# Por grupos
tapply(consulta$sesiones, consulta$diagnostico, sd)

# Histogramas por grupo, con el mismo eje
library(lattice)
histogram(~ sesiones | diagnostico, data = consulta, layout = c(1, 3))
