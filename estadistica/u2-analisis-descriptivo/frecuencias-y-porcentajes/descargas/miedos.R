# Miedo más intenso según el sexo: tabla de contingencia (datos de ejemplo, N = 120)
miedos <- read.csv("miedos.csv")
table(miedos$sexo, miedos$miedo)                                   # las cuentas
prop.table(table(miedos$sexo, miedos$miedo), 1) * 100              # porcentaje de fila
prop.table(table(miedos$sexo, miedos$miedo), 2) * 100              # porcentaje de columna
