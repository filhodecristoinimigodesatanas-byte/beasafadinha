/*
 * Código de acesso pessoal de quem compra.
 * Fica guardado no navegador e é enviado ao provedor de pagamentos para que a
 * compra seja ligada a esta pessoa depois do pagamento.
 */

const TOKEN_KEY = "bea-pereira:access-token";

function createToken(): string {
  const random = () => crypto.randomUUID().replace(/-/g, "");
  return random() + random();
}

export function getAccessToken(): string {
  const stored = window.localStorage.getItem(TOKEN_KEY);
  if (stored) {
    return stored;
  }

  const generated = createToken();
  window.localStorage.setItem(TOKEN_KEY, generated);
  return generated;
}
