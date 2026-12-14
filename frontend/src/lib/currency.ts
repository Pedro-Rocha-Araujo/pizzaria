

export function formatCurrency(value: number) {
  const valueFormated = (value/100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
  return valueFormated
}