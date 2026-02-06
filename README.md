# 🧑‍💼 Employee Management API

REST API for managing employees of a fictitious company, developed with **.NET 9**, applying **Clean Architecture**, **Fluent Validation**, **CQRS**,  **Entity Framework Core**, and **Docker**.

---

## 🏗️ Architecture

The project follows **Clean Architecture**, organized into layers:

```
EmployeeManagement
│
├── Api              # Controllers, Authentication, Swagger, IoC
├── Application      # CQRS, Commands, Queries, Handlers,Validations
├── Domain           # Entities, Business Rules<!--  -->
├── Infrastructure   # EF Core, Repositories, Auth, JWT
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
http://localhost:5091/swagger/index.html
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

### Clients
- `POST /api/v1/Clients`
- `GET /api/v1/Clients`
- `GET /api/v1/Clients/{id}`
- `PUT /api/v1/Clients/{id}`
- `DELETE /api/v1/Clients/{id}`

### Branchs
- `POST /api/v1/Branchs`
- `GET /api/v1/Branchs`
- `GET /api/v1/Branchs/{id}`
- `PUT /api/v1/Branchs/{id}`
- `DELETE /api/v1/Branchs/{id}`


### Products
- `POST /api/v1/Products`
- `GET /api/v1/Products`
- `GET /api/v1/Products/{id}`
- `PUT /api/v1/Products/{id}`
- `DELETE /api/v1/Products/{id}`


### Users
- `POST /api/v1/Users`
- `GET /api/v1/Users`
- `GET /api/v1/Users/{id}`
- `PUT /api/v1/Users/{id}`
- `DELETE /api/v1/Users/{id}`

### Orders
- `POST /api/v1/Orders`
- `GET /api/v1/Orders`
- `GET /api/v1/Orders/{id}`
- `PUT /api/v1/Orders/{id}`
- `DELETE /api/v1/Orders/{id}`


### Auth
- `POST /api/v1/Auth/Login`


All endpoints (except login) require a **valid JWT token**.

---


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
cd orcamentopwa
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
│   ├── app/  
      ├── branch/      # page module   
      ├── client/      # page module
      ├── order/       # page module
      ├── product/       # page module
      ├── components/      # components
      ├── helpers/      # components
      ├── models/      # entities
      ├── services/    # services access
      ├── utils/    # services access
└── package.json
```






