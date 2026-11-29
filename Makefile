.PHONY: all prg iq clean key web help

# Default target builds both PRG and IQ
all:
	@./scripts/build.sh all

# Build .prg for USB sideloading to Garmin watch
prg:
	@./scripts/build.sh prg

# Build .iq for Garmin Connect IQ Developer Dashboard (Beta app)
iq:
	@./scripts/build.sh iq

# Start local web workstation (Vite + React)
web:
	cd web && npm run dev -- --host

# Remove compiled artifacts
clean:
	@./scripts/build.sh clean

# Generate or verify developer key
key:
	@./scripts/build.sh key

help:
	@./scripts/build.sh help
	@echo "  make web    - Launch web companion workstation (http://localhost:8080)"
	@echo "  make web    - Launch web React/MapLibre workstation (Vite dev server)"


