
function botBen(command, names = []) {
  switch (command.toLowerCase()) {
    case "lustigkeits-check":
      return names.map(name =>
        `${name}: ${Math.floor(Math.random() * 101)}% 😂`
      ).join("\n");

    case "ping":
      return "🏓 Pong! Bot Ben 2 ist online!";

    case "hilfe":
      return "Befehle: ping, lustigkeits-check, hilfe";

    default:
      return "Diesen Befehl kenne ich noch nicht.";
  }
}

console.log(botBen("ping"));
