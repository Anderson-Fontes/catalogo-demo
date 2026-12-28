import { describe, expect, it } from "vitest";
import { linkWhatsapp, mensagemAgendamento } from "@/lib/servicos";

describe("agendamento pelo WhatsApp", () => {
  it("lista todos os serviços escolhidos em uma única mensagem", () => {
    expect(mensagemAgendamento(["Manicure", "Lash lifting"])).toBe(
      "Olá! Gostaria de agendar:\n- Manicure\n- Lash lifting",
    );
  });

  it("envia a mensagem para o número do studio", () => {
    const url = new URL(linkWhatsapp(["Manicure"]));
    expect(url.origin + url.pathname).toBe("https://wa.me/5512988966498");
    expect(url.searchParams.get("text")).toBe("Olá! Gostaria de agendar:\n- Manicure");
  });

  it("abre a conversa sem texto quando nada foi escolhido", () => {
    expect(linkWhatsapp()).toBe("https://wa.me/5512988966498");
  });
});
