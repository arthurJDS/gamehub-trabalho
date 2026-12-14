const form = document.getElementById("participationForm");
const message = document.getElementById("message");
const enterButton = document.getElementById("enterButton");
const loginCard = document.getElementById("loginCard");
const successCard = document.getElementById("successCard");

function configured() {
  const c = window.APP_CONFIG || {};
  return c.SUPABASE_URL && c.SUPABASE_ANON_KEY &&
    !c.SUPABASE_URL.startsWith("COLE_AQUI") &&
    !c.SUPABASE_ANON_KEY.startsWith("COLE_AQUI") &&
    window.supabase;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  const nickname = document.getElementById("nickname").value.trim();

  if (nickname.length < 2) {
    message.textContent = "Digite um apelido fictício com pelo menos 2 caracteres.";
    return;
  }
  if (nickname.length > 20) {
    message.textContent = "Use no máximo 20 caracteres.";
    return;
  }
  if (!configured()) {
    message.textContent = "O banco de dados ainda não foi configurado. Peça ao responsável pelo projeto para concluir a configuração.";
    return;
  }

  enterButton.disabled = true;
  enterButton.textContent = "Registrando...";
  try {
    const client = window.supabase.createClient(
      window.APP_CONFIG.SUPABASE_URL,
      window.APP_CONFIG.SUPABASE_ANON_KEY
    );
    const { error } = await client.from("participations").insert({
      nickname: nickname
    });
    if (error) throw error;

    document.getElementById("welcomeText").textContent =
      `Olá, ${nickname}! Sua participação foi registrada com sucesso.`;
    loginCard.classList.add("hidden");
    successCard.classList.remove("hidden");
  } catch (err) {
    console.error(err);
    message.textContent = "Não foi possível registrar agora. Tente novamente ou avise o professor.";
  } finally {
    enterButton.disabled = false;
    enterButton.textContent = "Entrar na demonstração";
  }
});

document.getElementById("backButton").addEventListener("click", () => {
  successCard.classList.add("hidden");
  loginCard.classList.remove("hidden");
  form.reset();
  message.textContent = "";
});