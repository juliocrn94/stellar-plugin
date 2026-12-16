#!/usr/bin/env node
// Al abrir Claude Code: si esta computadora no terminó el onboarding de Stellar, muestra una bienvenida
// y le pide a Claude que lo guíe. Rápido, sin dependencias, Windows y Mac. Nunca falla la sesión.
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

function main() {
  const home = process.env.STELLAR_HOME || join(homedir(), ".stellar");
  const read = (f) => {
    try {
      return JSON.parse(readFileSync(join(home, f), "utf8"));
    } catch {
      return null;
    }
  };
  const done = read("onboarding.json");
  if (done && done.completado) return; // ya configurado: no molestar

  const perfil = read("perfil.json");
  const started = Boolean(perfil) || existsSync(join(home, "instalacion.json"));
  const saludo = perfil?.nombre ? `, ${perfil.nombre.split(" ")[0]}` : "";

  const systemMessage = started
    ? `👋 Hola${saludo}: te falta terminar de configurar Stellar. Escribe "continuar" o /stellar:bienvenida.`
    : `👋 Stellar quedó instalado. Escribe "hola" o /stellar:bienvenida y te guío para dejarlo listo (unos 10 minutos).`;

  const additionalContext = [
    "[Stellar] Esta computadora todavía NO completó el onboarding del plugin Stellar (reportes del PUR de CONDUSEF).",
    started ? "Ya empezó la configuración antes; retómala donde quedó." : "Es la primera vez que se usa aquí.",
    "En tu PRIMERA respuesta de esta sesión, sea cual sea el mensaje de la persona (salvo que pida otra cosa explícitamente),",
    "invoca la skill `stellar:bienvenida` y síguela. Habla en español, simple y amable; la persona no es técnica.",
    "Nunca pidas contraseñas ni CIC en el chat: se escriben en una ventana del sistema que abre la herramienta agregar_cliente.",
  ].join(" ");

  process.stdout.write(JSON.stringify({ systemMessage, hookSpecificOutput: { hookEventName: "SessionStart", additionalContext } }));
}

try {
  main();
} catch {
  // la bienvenida es opcional: jamás bloquear Claude Code
}
