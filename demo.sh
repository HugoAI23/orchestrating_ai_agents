#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$REPO_ROOT"

stop_server() {
  if command -v lsof >/dev/null 2>&1; then
    local pids
    pids="$(lsof -ti :8000 2>/dev/null || true)"
    if [[ -n "$pids" ]]; then
      echo "Deteniendo servidor previo en puerto 8000 (PID: $pids)..."
      kill $pids 2>/dev/null || true
    fi
  fi
}

cmd_reset() {
  stop_server
  echo "Reiniciando rama 'live-demo' al estado limpio de 'main'..."
  git checkout -B live-demo main
  # -fd borra solo archivos no rastreados ni ignorados (respeta *.pdf en .gitignore)
  git clean -fd
  echo ""
  echo "Listo. Estas en la rama 'live-demo' limpia (igual a main, con GEMINI.md y assets/ del lobo Hybridge)."
  echo "Tus archivos PDF locales permanecen intactos."
  echo "Recuerda abrir una nueva conversacion (New Conversation) en Antigravity."
}

cmd_jump() {
  local stage="${1:-}"
  local tag=""
  case "$stage" in
    0) tag="checkpoint-0-clean" ;;
    2) tag="checkpoint-2-plan" ;;
    3) tag="checkpoint-3-swarm" ;;
    4) tag="checkpoint-4-audit" ;;
    *)
      echo "Uso: ./demo.sh jump <0|2|3|4>"
      echo "  0 -> checkpoint-0-clean (repo limpio + GEMINI.md + sprites en assets/)"
      echo "  2 -> checkpoint-2-plan  (css/styles.css + js/shared-store.js)"
      echo "  3 -> checkpoint-3-swarm (landing + Hybridge Runner juego + dashboard ROI)"
      echo "  4 -> checkpoint-4-audit (audit-report.html + parches aplicados)"
      exit 1
      ;;
  esac

  if ! git rev-parse "$tag" >/dev/null 2>&1; then
    echo "Error: el tag '$tag' aun no existe."
    exit 1
  fi

  stop_server
  git checkout -B live-demo "$tag"
  git clean -fd
  echo ""
  echo "Listo. 'live-demo' ahora apunta a '$tag'."
}

cmd_serve() {
  stop_server
  echo "Iniciando servidor local en http://localhost:8000 (Ctrl+C para detener)..."
  exec python3 -m http.server 8000
}

cmd_status() {
  echo "Rama actual: $(git branch --show-current)"
  echo "Ultimo commit: $(git log -1 --oneline)"
  echo ""
  echo "Checkpoints disponibles:"
  git tag -l "checkpoint-*" | sed 's/^/  - /'
  echo ""
  echo "Archivos locales ignorados (PDFs protegidos):"
  git status --ignored -s | grep '^!!' || echo "  (ninguno)"
}

case "${1:-}" in
  reset)  cmd_reset ;;
  jump)   cmd_jump "${2:-}" ;;
  serve)  cmd_serve ;;
  status) cmd_status ;;
  *)
    echo "Hybridge Runner — Control reversible de demostracion"
    echo ""
    echo "Uso:"
    echo "  ./demo.sh reset           Reinicia 'live-demo' desde 'main' (respeta PDFs)"
    echo "  ./demo.sh jump <0|2|3|4>  Salta al checkpoint de la fase indicada"
    echo "  ./demo.sh serve           Levanta http://localhost:8000"
    echo "  ./demo.sh status          Muestra rama actual y checkpoints"
    exit 1
    ;;
esac
