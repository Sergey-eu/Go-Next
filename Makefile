.PHONY: dev docker help

help:
	@echo "Available commands:"
	@echo "  make dev     - Run locally (auto-setup + hot reload)"
	@echo "  make docker  - Run in Docker"

dev:
	@echo "🚀 Setting up local development..."
	@if ! command -v protoc-gen-go >/dev/null 2>&1; then \
		echo "→ Installing protoc tools..."; \
		go install google.golang.org/protobuf/cmd/protoc-gen-go@v1.36.3; \
		go install google.golang.org/grpc/cmd/protoc-gen-go-grpc@v1.5.1; \
	fi
	@if ! command -v air >/dev/null 2>&1; then \
		echo "→ Installing air (Go live reload)..."; \
		go install github.com/air-verse/air@latest; \
	fi
	@if [ ! -d "go-city-service/proto/city" ]; then \
		echo "→ Generating Go proto files..."; \
		export PATH="$$PATH:$$(go env GOPATH)/bin" && \
		mkdir -p go-city-service/proto/city && \
		protoc --go_out=go-city-service/proto/city --go_opt=paths=source_relative \
		       --go-grpc_out=go-city-service/proto/city --go-grpc_opt=paths=source_relative \
		       -I proto proto/city.proto; \
	fi
	@echo "→ Installing Node dependencies..."
	@cd web && pnpm install
	@if [ ! -f "web/lib/generated/city.ts" ]; then \
		echo "→ Generating TypeScript proto types..."; \
		cd web && pnpm run proto; \
	fi
	@if command -v nginx >/dev/null 2>&1; then \
		echo "→ Configuring Nginx..."; \
		if [ -d /opt/homebrew/etc/nginx ]; then \
			sudo cp nginx/nginx.local.conf /opt/homebrew/etc/nginx/nginx.conf 2>/dev/null || true; \
		elif [ -d /usr/local/etc/nginx ]; then \
			sudo cp nginx/nginx.local.conf /usr/local/etc/nginx/nginx.conf 2>/dev/null || true; \
		fi; \
		echo "→ Starting Nginx..."; \
		sudo nginx 2>/dev/null || sudo nginx -s reload 2>/dev/null || true; \
	fi
	@echo ""
	@echo "✅ Setup complete!"
	@echo "📍 Next.js:  http://localhost:3000 (hot reload)"
	@echo "📍 Go:       http://localhost:8080 (hot reload via air)"
	@echo "📍 App:      http://localhost"
	@echo ""
	@trap 'kill 0' EXIT; \
	export PATH="$$PATH:$$(go env GOPATH)/bin" && \
	cd go-city-service && go mod download && air & \
	cd web && pnpm dev

docker:
	@docker compose up --build
