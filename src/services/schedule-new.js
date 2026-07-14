import { apiConfig } from "./api-config";

export async function scheduleNew({id, name, when}){
  try {
    // Faz a requisição para enviar os dados do agendamento
    await fetch(`${apiConfig.baseURL}/schedules`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({id, name, when})
    })
    
    // Exibe uma mensagem sobre o agendamento realizado
    alert("Agendamento realizado com sucesso!");
  } 
  
  catch (error) {console.error("Erro ao criar agendamento:", error);

    alert("Não foi possível realizar o agendamento. Tente novamente mais tarde.");
    
  }
}