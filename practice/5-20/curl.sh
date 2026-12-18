#!/usr/bin/env bash
# Requests to the echo server. Start it first, in another terminal: node practice/5-20/app.js
# Run with: bash practice/5-20/curl.sh

url=http://localhost:${PORT:-3000}/api

echo '--- GET film ---'
curl -s "$url/films"
echo

echo '--- GET film 1 ---'
curl -s "$url/films/1"
echo

echo '---POST films ---'
curl -s -X POST -H 'Content-Type: application/json' -d '{"title":"Persona","year":1966,"rating":8.1,"director_id":3}' "$url/films"
echo

echo '--- PUT film 7 ---'
curl -s -X PUT -H 'Content-Type: application/json' -d '{"title":"Persona","year":1966,"rating":8.2,"director_id":3}' "$url/films/7"
echo

echo '--- DELETE film 7---'
curl -s -i  -X DELETE "$url/films/7"
echo

echo '--- GET deleted film ---'
curl -s -i "$url/films/7"
echo
