#!/bin/bash

echo "Removing old MSSQL container"
docker rm -f emirdb

echo "Removing old MSSQL volume"
docker volume rm emirdb

./create_db.sh

