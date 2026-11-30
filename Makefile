.PHONY: all prg iq clean key web screenshots help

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

# Capture updated desktop & mobile web screenshots into store-assets/
screenshots:
	node scripts/capture-web-screenshots.mjs

# Remove compiled artifacts
clean:
	@./scripts/build.sh clean

# Generate or verify developer key
key:
	@./scripts/build.sh key

help:
	@./scripts/build.sh help
	@echo "  make web         - Launch web React/MapLibre companion (Vite dev server)"
	@echo "  make screenshots - Capture desktop & mobile web screenshots into store-assets/"


