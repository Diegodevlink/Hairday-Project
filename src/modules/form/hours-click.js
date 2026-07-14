export function hoursClick() {
  const hours = document.querySelectorAll('.hour-available')

  hours.forEach(( available) => {
    available.addEventListener("click", (selected) => {

      // Remove a classe de todos os horários disponíveis.
      hours.forEach((hour) => {
        hour.classList.remove("hour-selected")
      })

      // Adiciona uma classe na li clicada para indicar que foi selecionada.
      selected.target.classList.add("hour-selected")
    })
  })
}