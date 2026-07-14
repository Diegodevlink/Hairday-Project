import { apiConfig } from "./api-config.js";

export async function scheduleCancel({id}) {
  try {
    const numericId = Number(id)

    if (Number.isNaN(numericId)) {
      throw new Error("ID inválido para cancelamento")
    }

    const response = await fetch(`${apiConfig.baseURL}/schedules/${numericId}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      throw new Error(`Falha ao cancelar agendamento: ${response.status} ${response.statusText}`)
    }

    alert("Agendamento cancelado com sucesso")
  } catch (error) {
    console.error(error)
    alert("Não foi possível cancelar o agendamento")
  }
}