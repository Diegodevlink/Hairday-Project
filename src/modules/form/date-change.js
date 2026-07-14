// Seleciona o input de data.
import { scheduleDays} from "../schedules/load"
const selectedDate = document.getElementById("date")

// Recarrega a lista de horários disponíveis quando a data for alterada.
selectedDate.onchange = () => scheduleDays()
  
