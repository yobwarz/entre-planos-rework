Hooks.on("renderItemSheet5e", (sheet) => {
  const item = sheet.document;
  if (!["spell", "race", "feat", "subclass"].includes(item?.type) || item.system.source?.book !== "Entre Planos (R)") return;
  sheet.element?.classList.add("ep-magia-expandida");
});

