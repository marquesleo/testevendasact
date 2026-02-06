# 🧑‍💼 Employee Management API

REST API for managing employees of a fictitious company, developed with **.NET 9**, applying **Clean Architecture**, **Fluent Validation**, **CQRS**,  **Entity Framework Core**, and **Docker**.

---

## 🏗️ Architecture

The project follows **Clean Architecture**, organized into layers:

```
EmployeeManagement
│
├── Api              # Controllers, Authentication, Swagger, IoC
├── Application      # CQRS, Commands, Queries, Handlers
├── Domain           # Entities, Business Rules<!--  -->
├── Infrastructure   # EF Core, Repositories, Auth, JWT
├── Testes            # Domain and handler tests
```

### Applied Patterns
- ✅ Clean Architecture
- ✅ Fluent Validation
- ✅ CQRS with MediatR
- ✅ Repository Pattern
- ✅ Domain-Driven Design (DDD - light approach)

---


## 📦 Technologies Used

- .NET 9
- ASP.NET Core Web API
- Entity Framework Core
- FluentValidation
- SQL Server
- MediatR
- BCrypt
- Docker & Docker Compose
- Swagger / OpenAPI
- xUnit (Tests)

---

## 🐳 Running with Docker (recommended)

### Prerequisites
- Docker
- Docker Compose

### Start the application
```bash
docker compose up --build
```

The API will be available at:
```
https://localhost:7197/swagger
```

---

## ▶️ Running Locally (without Docker)

### Prerequisites
- .NET 9 SDK
- SQL Server

### Steps
```bash
dotnet restore
dotnet ef migrations --project  Infrastructure/Infrastructure.csproj  --startup-project API/API.csproj  add InitialCreate
dotnet ef database --project Infrastructure/Infrastructure.csproj  --startup-project API/API.csproj UPDATE   
dotnet run --project Api
```

---

## 📚 Main Endpoints

### Carros
- `POST /api/v1/carros`
- `GET /api/v1/carros`
- `GET /api/v1/carros/{id}`
- `PUT /api/v1/carros/{id}`
- `DELETE /api/v1/carros/{id}`

### Clientes
- `POST /api/v1/clientes`
- `GET /api/v1/clientes`
- `GET /api/v1/clientes/{id}`
- `PUT /api/v1/clientes/{id}`
- `DELETE /api/v1/clientes/{id}`

### Seguros
- `POST /api/v1/seguros`
- `GET /api/v1/seguros`
- `GET /api/v1/seguros/{id}`
- `PUT /api/v1/seguros/{id}`
- `DELETE /api/v1/seguros/{id}`
- `GET /api/v1/seguros/calcularseguro/{idCarro}/{valor}`
- `GET /api/v1/seguros/retornarmediaaritmetica`

All endpoints (except login) require a **valid JWT token**.

---

## 🧪 Tests

The project includes tests focused on:

- Application calculate secure


Run tests with:
```bash
dotnet test
```

## 🖥 Frontend
Frontend application responsible for report avarage metrics flows.

---

### 🧰 Tech Stack

* Angular
* TypeScript

---

### ▶️ Running the Frontend

```bash
npm install -g @angular/cli
cd seguro-app
ng serve
```

The application will be available at:

```
http://localhost:4200
```


### 🛡 Protected Routes

* Routes such as **relatorio** are protected using a `relatorio`

---

### 📁 Frontend Structure

```text
frontend/
├── src/
│   ├── app/           # root
│     ├── models/      # entities
│     ├── pages/       # pages report
│     ├── services/    # services access
└── package.json
```






