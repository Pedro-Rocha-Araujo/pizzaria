

export function formatCurrency(value: number) {
  const valueFormated = (value/100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
  return valueFormated
}

export function formatInput(value: number) {
  const valueFormated = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
  return valueFormated
}