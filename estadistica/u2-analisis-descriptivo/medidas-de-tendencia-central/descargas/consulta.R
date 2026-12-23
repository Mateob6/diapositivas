# Consulta psicológica: sesiones asistidas (datos de ejemplo, n = 120)
consulta <- read.csv("consulta.csv")

# Las tres medidas
mean(consulta$sesiones)
median(consulta$sesiones)
tabla <- table(consulta$sesiones)          # R no trae una función para la moda
names(tabla)[tabla == max(tabla)]

# Por grupos
tapply(consulta$sesiones, consulta$diagnostico, mean)
tapply(consulta$sesiones, consulta$diagnostico, median)

# Gráficos
hist(consulta$sesiones)
abline(v = mean(consulta$sesiones))
abline(v = median(consulta$sesiones), lty = 2)
barplot(tapply(consulta$sesiones, consulta$diagnostico, mean))
