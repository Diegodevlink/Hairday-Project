import dayjs from "dayjs"

import {scheduleNew} from "../../services/schedule-new.js"
import {scheduleDays} from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

// Data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual no campo de data do formulário e Define a data mínima como sendo a data atual
selectedDate.value = inputToday
selectedDate.min = inputToday

form.onsubmit = async (event) => {
  // Previne o comportamento do formulário de enviar os dados e recarregar a página
  event.preventDefault()

  try {
    // Recuperando o nome do cliente.
    const name = clientName.value.trim()

    if(!name) {
      return alert("Informe o nome do cliente!")
    }
    // Recupera o horário selecionado.
    const hourSelected = document.querySelector(".hour-selected")
    
    // Recupera o horário selecionado.
    if(!hourSelected) {
      return alert("Selecione a hora.")
    }

    // Recupera some a hora.
    const [hour] = hourSelected.innerText.split(":")

    // Insere a hora na data
    const when = dayjs(selectedDate.value).add(hour, "hour")
    
    // Gera um ID
    const id = new Date().getTime()

    // Faz o agendamento
    await scheduleNew({
      id,
      name,
      when,
    })

    //Recarrega os agendamentos...
    await scheduleDays()

    // Limpa o imput de nome do cliente.
    clientName.value = ""
  
  } catch (error) {
    alert("Não foi possível realizar o agendamento. Tente novamente mais tarde.")
  }
}