#!/usr/bin/env bash
# Requests to the echo server. Start it first, in another terminal: node practice/5-10/app.js
# Run with: bash practice/5-10/curl.sh

url=http://localhost:${PORT:-3000}

echo '--- GET with a query string'
curl -s "$url/echo?search=aw"
echo

echo '--- POST with a JSON body'
curl -s -X POST -H 'Content-Type: application/json' -d '{"title":"Lady Bird"}' "$url/echo"
echo 

echo '--- DELETE ---'
curl -s -i -X DELETE "$url/echo"
echo 

echo '--- PUT ---'
curl -s -X PUT -H 'Content-Type: application/json' -d '{"title":"Lady Big Bird"}' "$url/echo"
echo