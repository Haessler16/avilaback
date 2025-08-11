FROM mongo:7.0

COPY scripts/mongo-init.js /docker-entrypoint-initdb.d/
