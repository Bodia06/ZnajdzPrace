#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SERVER="$ROOT/server"
CLIENT="$ROOT/client"

if [ -t 1 ]; then
	BOLD=$'\033[1m'; GREEN=$'\033[32m'; RED=$'\033[31m'; YELLOW=$'\033[33m'; RESET=$'\033[0m'
else
	BOLD=''; GREEN=''; RED=''; YELLOW=''; RESET=''
fi

info() { printf '%s==>%s %s\n' "$GREEN$BOLD" "$RESET" "$*"; }
warn() { printf '%s!!%s  %s\n' "$YELLOW$BOLD" "$RESET" "$*"; }
fail() { printf '%sxx%s  %s\n' "$RED$BOLD" "$RESET" "$*" >&2; exit 1; }

usage() {
	cat <<EOF
Użycie: ./dev.sh <komenda>

  start      uruchom bazę i S3, zastosuj migracje, odpal serwer i klienta (domyślnie)
  infra      uruchom tylko Postgres i SeaweedFS
  migrate    zastosuj migracje bazy danych
  check      sprawdź typy serwera i lint klienta
  status     pokaż stan kontenerów
  stop       zatrzymaj kontenery (dane zostają)
  reset      zatrzymaj kontenery i USUŃ dane bazy oraz logo
  clean      wyczyść cache Next.js (client/.next)
  help       ta pomoc
EOF
}

require() {
	command -v "$1" >/dev/null 2>&1 || fail "Brak programu: $1"
}

check_requirements() {
	require docker
	require node
	require npm
	docker info >/dev/null 2>&1 || fail "Docker nie działa. Uruchom Docker Desktop i spróbuj ponownie."
	[ -f "$SERVER/.env" ] || fail "Brak server/.env (DATABASE_URL, POSTGRES_*, JWT_SECRET, S3_*)."
}

check_env_keys() {
	local missing=()
	local key
	for key in DATABASE_URL POSTGRES_USER POSTGRES_PASSWORD POSTGRES_DB JWT_SECRET S3_ENDPOINT S3_BUCKET S3_ACCESS_KEY S3_SECRET_KEY; do
		grep -Eq "^[[:space:]]*${key}=." "$SERVER/.env" || missing+=("$key")
	done
	if [ "${#missing[@]}" -gt 0 ]; then
		fail "W server/.env brakuje: ${missing[*]}"
	fi
}

install_deps() {
	local dir
	for dir in "$SERVER" "$CLIENT"; do
		if [ ! -d "$dir/node_modules" ]; then
			info "npm install w $(basename "$dir")"
			(cd "$dir" && npm install)
		fi
	done
}

start_infra() {
	info "Postgres (server/compose.yaml)"
	(cd "$SERVER" && docker compose up -d --wait db)
	info "SeaweedFS S3 (docker-compose.yml)"
	(cd "$ROOT" && docker compose up -d seaweedfs)
}

wait_for_s3() {
	local tries=30
	info "Czekam na S3 (localhost:8333)"
	until (exec 3<>/dev/tcp/127.0.0.1/8333) 2>/dev/null; do
		tries=$((tries - 1))
		[ "$tries" -gt 0 ] || fail "SeaweedFS nie odpowiada na porcie 8333."
		sleep 1
	done
}

migrate() {
	info "Migracje bazy"
	(cd "$SERVER" && npm run db:migrate)
}

run_apps() {
	local server_pid client_pid
	info "Serwer: http://localhost:4000   Klient: http://localhost:3000"
	warn "Ctrl+C zatrzymuje oba procesy"

	(cd "$SERVER" && exec npm run dev) &
	server_pid=$!
	(cd "$CLIENT" && exec npm run dev) &
	client_pid=$!

	trap 'kill "$server_pid" "$client_pid" 2>/dev/null || true; wait 2>/dev/null || true; exit 0' INT TERM
	wait "$server_pid" "$client_pid"
}

cmd="${1:-start}"

case "$cmd" in
	start)
		check_requirements
		check_env_keys
		install_deps
		start_infra
		wait_for_s3
		migrate
		run_apps
		;;
	infra)
		check_requirements
		start_infra
		wait_for_s3
		info "Gotowe"
		;;
	migrate)
		check_requirements
		start_infra
		migrate
		;;
	check)
		require npm
		info "Typecheck serwera"
		(cd "$SERVER" && npm run typecheck)
		info "Lint klienta"
		(cd "$CLIENT" && npm run lint)
		;;
	status)
		require docker
		(cd "$SERVER" && docker compose ps)
		(cd "$ROOT" && docker compose ps)
		;;
	stop)
		require docker
		(cd "$ROOT" && docker compose stop)
		(cd "$SERVER" && docker compose stop)
		;;
	reset)
		require docker
		warn "To usunie dane bazy i wszystkie logo."
		read -r -p "Wpisz 'tak', aby kontynuować: " answer
		[ "$answer" = "tak" ] || fail "Przerwano."
		(cd "$ROOT" && docker compose down -v)
		(cd "$SERVER" && docker compose down -v)
		;;
	clean)
		rm -rf "$CLIENT/.next"
		info "Usunięto client/.next"
		;;
	help|-h|--help)
		usage
		;;
	*)
		usage
		exit 1
		;;
esac
