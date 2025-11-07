@echo off

echo Removing old MSSQl container
docker rm -f emirdb

echo Removing old MSSQL volume
docker volume rm emirdb

call create_db.bat

@echo on