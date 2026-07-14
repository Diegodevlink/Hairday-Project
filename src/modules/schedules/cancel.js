const periods = document.querySelectorAll('.period')
import { scheduleCancel } from "../../services/schedule-cancel.js"
import {scheduleDays} from "./load.js"

// Gera evento de click para cada list(manhã tarde e noite)
periods.forEach((period) => {
  // Captura o evento de click
  period.addEventListener("click", async (event) => {
    if(event.target.classList.contains("cancel-icon")){
      // Obtém a li pai do elemento clicado
      const item = event.target.closest("li")

      // Pega o id do agendamento para remover
      const {id} = item.dataset
      let isConfirm = false

      // Confirma que o ID foi selecionado
      if(id) {
        // Confirma se o usuário quer cancelar.
        isConfirm = confirm("Tem certeza que deseja cancelar o agendamento?")
      }

      if(isConfirm){
        // Faz a requisição na API para cancelar o agendamento
        await scheduleCancel ({id})
        // Recarrega os agendamentos
        scheduleDays()
      }
    }
  })
})