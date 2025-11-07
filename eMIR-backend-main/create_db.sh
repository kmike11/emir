#!/bin/bash

echo "Creating MSSQL volume"

echo "Starting MSSQL in docker..."
docker run --name emirdb -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=1Secure*Password1" -v emirdb:/var/opt/mssql -p 1433:1433 -d mcr.microsoft.com/mssql/server:2022-latest

echo "Waiting for MSSQL to start..."

check_connection() {
    sleep 2
    echo "Attempting to connect to MSSQL..."
    docker exec emirdb /opt/mssql-tools/bin/sqlcmd -S localhost -U sa -P 1Secure*Password1 -Q "SELECT 1" > /dev/null 2>&1
}

until check_connection; do
    echo "MSSQL not yet available, retrying..."
done

echo "MSSQL is now available."

#echo "Applying migrations..."
#cd eMIR.Backend.Database

#dotnet ef database update
