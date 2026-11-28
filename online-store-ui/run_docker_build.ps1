$ErrorActionPreference = 'Stop'

# Legacy ACR rollback:
# docker build -t "onlinestorecr.azurecr.io/onlinestore.estore.ui:latest" .

docker build -t "ghcr.io/store-engine/onlinestore.estore.ui:latest" .
