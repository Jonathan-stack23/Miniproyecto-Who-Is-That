# Imagen de producción para PocketBase en Fly.io
# Descarga el binario oficial de PocketBase para Linux y sirve
# el backend + el frontend (pb_public) en el puerto 8080.
FROM alpine:3.20

ARG PB_VERSION=0.40.6

RUN apk add --no-cache unzip ca-certificates wget && \
    wget -q "https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip" -O /tmp/pb.zip && \
    unzip /tmp/pb.zip -d /pb && \
    rm /tmp/pb.zip && \
    chmod +x /pb/pocketbase

WORKDIR /pb

# Estructura del proyecto: migraciones (crean el esquema) y frontend estático.
COPY ./pb_migrations /pb/pb_migrations
COPY ./pb_public /pb/pb_public

EXPOSE 8080

# Los datos (SQLite, usuarios, salas) se guardan en /pb/pb_data,
# que en Fly.io es un volumen persistente.
CMD ["/pb/pocketbase", "serve", "--http=0.0.0.0:8080", "--dir=/pb/pb_data", "--migrationsDir=/pb/pb_migrations", "--publicDir=/pb/pb_public"]
