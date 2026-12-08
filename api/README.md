## Express.js Server for CPAN212 Group 2 Project

## Testing

### Curl commands for each endpoint
```shell
curl -i -c jar.txt -X POST "http://localhost:4000/api/auth/login" \
-H "Content-Type: application/json" \
-d '{"email":"demo@yumi.com", "password":"TestDemo1234"}'
```
Expected status code: 201 Created
```shell
curl -i -b jar.txt "http://localhost:4000/api/auth/me"
```
Expected status code: 200 OK
```shell
curl -i -b jar.txt -X POST "http://localhost:4000/api/watchlists" \
-H "Content-Type: application/json" \
-d '{"name":"Curl test list", "description":"Made by the curl tests"}'
```
Expected status code: 201 Created
```shell
curl -i -X POST "http://localhost:4000/api/watchlists" \
-H "Content-Type: application/json" \
-d '{"name":"Not signed in"}'
```
Expected status code: 401 Unauthorized
```shell
curl -i -c jar2.txt -X POST "http://localhost:4000/api/auth/register" \
-H "Content-Type: application/json" \
-d '{"name":"Second User", "email":"second@yumi.com", "password":"SecondUser123"}'
```
Expected status code: 201 Created
```shell
curl -i -b jar2.txt -X PUT \
"http://localhost:4000/api/watchlists/6b184a1c4cc0878bf960aaf6" \
-H "Content-Type: application/json" \
-d '{"name":"Not yours"}'
```
Expected status code: 403 Forbidden
```shell
curl -i -b jar.txt -X DELETE \
"http://localhost:4000/api/watchlists/6b184a1c4cc0878bf960aaf6"
```
Expected status code: 204 No Content
```shell
curl -i -b jar.txt -c jar.txt -X POST \
"http://localhost:4000/api/auth/logout"

curl -i -b jar.txt "http://localhost:4000/api/auth/me"
```
Expected status codes: 204 No Content, 401 Unauthorized
```shell
curl -i "http://localhost:4000/api/anime/search?q=bleach"
```
Expected status code: 200 OK
```shell
curl -i "http://localhost:4000/api/watchlist-entries/"
```
Expected status code: 200 OK
```shell
curl -i "http://localhost:4000/api/watchlist-entries/6b184a1c4cc0878bf960aaf5"
```
Expected status code: 200 OK
```shell
curl -i -b jar.txt -X POST "http://localhost:4000/api/watchlist-entries/" \
-H "Content-Type: application/json" \
-d '{"watchlistId":"6b184a1c4cc0878bf960aaf5","malId":2,"title":"Naruto"}'
```
Expected status code: 201 Created
```shell
curl -i -X PUT "http://localhost:4000/api/watchlist-entries/6b184a1c4cc0878bf960aaf5" \
-H "Content-Type: application/json" \
-d '{"watchlistId":"6b184a1c4cc0878bf960aaf5","malId":2, "title": "Naruto: Shippuden"}'
```
Expected status code: 200 OK
```shell
curl -i -b jar.txt -X DELETE "http://localhost:4000/api/watchlist-entries/6b184a1c4cc0878bf960aaf5"
```
Expected status code: 204 No Content
```shell
curl -i "http://localhost:4000/api/watchlists/"
```
Expected status code: 200 OK
```shell
curl -i "http://localhost:4000/api/watchlists/6b184a1c4cc0878bf960aaf5"
```
Expected status code: 200 OK
```shell
curl -i -b jar,txt -X POST "http://localhost:4000/api/watchlists/" \
-H "Content-Type: application/json" \
-d '{"name":"Completed"}'
```
Expected status code: 201 Created
```shell
curl -i -X PUT "http://localhost:4000/api/watchlists/6b184a1c4cc0878bf960aaf5" \
-H "Content-Type: application/json" \
-d '{"name":"Finished"}'
```
Expected status code: 200 OK
```shell
curl -i -X DELETE "http://localhost:4000/api/watchlists/6b184a1c4cc0878bf960aaf5"
```
Expected status code: 204 No Content

### Curl command that fails validation
```shell
curl -i -b jar.txt -X POST "http://localhost:4000/api/watchlist-entries/" \
-H "Content-Type: application/json" \
-d '{"malId":2}'
```
Expected status code: 400 Bad Request

### Curl command that returns 404
```shell
curl -i "http://localhost:4000/api/watchlist-entries/101"
```
Expected status code: 404 Not Found

## How to run API
1. `cd api`
2. `npm install`
3. `cp .env.example .env`
4. `npm run dev`
5. `curl -i "http://localhost:4000/api/anime/search?q=naruto"`

## Environment variables
```env
PORT=4000
```

## Table of endpoints
| Method | Endpoint |
| --- | --- |
| GET | `/api/anime/search` |
| GET | `/api/watchlist-entries/` |
| GET | `/api/watchlist-entries/:id` |
| GET | `/api/watchlists/` |
| GET | `/api/watchlists/:id` |
| POST | `/api/watchlist-entries/` |
| POST | `/api/watchlists/` |
| PUT | `/api/watchlist-entries/:id` |
| PUT | `/api/watchlists/:id` |
| DELETE | `/api/watchlist-entries/:id` |
| DELETE | `/api/watchlists/:id` |
