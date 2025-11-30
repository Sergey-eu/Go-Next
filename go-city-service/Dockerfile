FROM golang:1.23-alpine AS builder

WORKDIR /app

RUN apk add --no-cache protobuf-dev

COPY go-city-service/go.mod go-city-service/go.sum* ./
RUN go mod download

RUN go install google.golang.org/protobuf/cmd/protoc-gen-go@v1.36.3 && \
    go install google.golang.org/grpc/cmd/protoc-gen-go-grpc@v1.5.1

COPY proto/ ./proto/
COPY go-city-service/ ./

RUN mkdir -p proto/city && \
    protoc --go_out=./proto/city --go_opt=paths=source_relative \
           --go-grpc_out=./proto/city --go-grpc_opt=paths=source_relative \
           -I ./proto ./proto/city.proto

RUN go build -o city-service .

FROM alpine:latest

RUN apk --no-cache add ca-certificates

WORKDIR /root/

COPY --from=builder /app/city-service .
COPY go-city-service/templates ./templates

EXPOSE 50051 8080

CMD ["./city-service"]
