(() => {
  const mc = document.modelContext;
  if (!mc) return;
  mc.registerTool({
    name: "get_company_info",
    description: "Retorna produtos, serviços e contato da SmartRoot.",
    inputSchema: { type: "object", properties: {} },
    async execute() {
      const text = await (await fetch("/llms.txt")).text();
      return { content: [{ type: "text", text }] };
    }
  });
  mc.registerTool({
    name: "open_contact_form",
    description: "Leva o visitante ao formulário de contato. Não envia nada.",
    inputSchema: { type: "object", properties: {} },
    async execute() {
      document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
      return { content: [{ type: "text", text: "Formulário de contato exibido." }] };
    }
  });
})();
