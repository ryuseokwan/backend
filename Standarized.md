# NestJS Enterprise Architecture — Full Standard

Feature-Driven, Strict Domain

---

## Core Principle

1 Domain = 1 Feature (mandatory)

Walaupun:

- hanya punya controller kecil
- hanya dipakai internal
- hanya berisi repository

Tetap harus dibuat sebagai feature sendiri.

---

## Root Structure

```text
src/
├── main.ts
├── app.module.ts
│
├── core/
│   ├── database/
│   ├── config/
│   ├── guards/
│   ├── interceptors/
│   ├── filters/
│   └── pipes/
│
├── shared/               # global, tanpa business logic
│   ├── utils/
│   ├── constants/
│   ├── types/
│   └── helpers/
│
├── features/             # core domain
│   ├── profile/
│   ├── employee/
│   ├── student/
│   ├── order/
│   └── payment/
```

---

## Domain Rule

Jangan berdasarkan endpoint atau grouping teknis.

Harus berdasarkan domain atau business.

Contoh benar:

```text
features/
├── profile/
├── employee/
├── student/
```

Walaupun di API digabung dalam satu endpoint, tetap dipisah berdasarkan domain.

Contoh salah:

```text
features/profile/
  ├── profile.controller.ts
  ├── profile.service.ts
```

Lalu semua domain dimasukkan ke profile. Ini akan menjadi god module.

---

## Feature Structure

```text
feature-name/
├── controllers/         # HTTP layer
├── use-cases/           # orchestration
├── services/            # business logic
├── repositories/        # database access
├── entities/            # ORM entities
├── dto/
├── types/
├── feature.module.ts
└── index.ts             # public API
```

---

## Layer Flow

```text
Controller
   ↓
Use Case
   ↓
Service
   ↓
Repository
   ↓
Database
```

---

## Rules

Tidak diperbolehkan:

- Controller langsung ke repository
- Controller langsung ke logic kompleks tanpa use-case
- Repository mengakses domain lain

---

## Controller Rule

Controller hanya untuk:

- menerima request
- validasi input (DTO)
- mengembalikan response

Tidak boleh:

- business logic
- akses database langsung

---

## Use Case Rule

Digunakan untuk:

- orchestration logic
- menggabungkan beberapa service
- entry point per action

Contoh:

```ts
export class GetFullProfileUseCase {
  constructor(
    private employeeService: EmployeeService,
    private studentService: StudentService,
  ) {}

  async execute(userId: string) {
    const [employee, student] = await Promise.all([
      this.employeeService.getByUserId(userId),
      this.studentService.getByUserId(userId),
    ]);

    return { employee, student };
  }
}
```

---

## Cross Feature Rule

Cross feature hanya boleh dilakukan di use-cases.

Tidak diperbolehkan:

- service import service lain secara langsung
- repository mengakses repository lain

---

## Service Rule

Service hanya untuk:

- business rules domain
- logic yang spesifik domain

Tidak boleh:

- orchestration besar
- komunikasi antar feature

---

## Repository Rule

Repository hanya untuk:

- query database
- mapping entity

Tidak boleh:

- business logic
- akses service lain

---

## Public API

Contoh benar:

```ts
import { EmployeeService } from '@/features/employee';
```

Contoh salah:

```ts
import { EmployeeService } from '@/features/employee/services/employee.service';
```

---

## Shared Rule

Boleh:

- helper
- utils
- constants

Tidak boleh:

- business logic
- repository

---

## Naming Convention

| Item       | Format     |
| ---------- | ---------- |
| Controller | PascalCase |
| Service    | PascalCase |
| Use Case   | PascalCase |
| Repository | PascalCase |
| DTO        | PascalCase |

---

## Anti Pattern

- God module
- God service
- Cross-feature di service
- Logic di shared
- Controller terlalu besar

---

## Mindset

1 Feature = 1 mini backend module

Setiap feature:

- memiliki controller sendiri
- memiliki business logic sendiri
- dapat berdiri sendiri
- tidak bergantung langsung ke feature lain

---

## Prioritas Engineering

1. Simplicity lebih penting dari complexity
2. Readability lebih penting dari cleverness
3. Consistency lebih penting dari perfection
4. Domain clarity lebih penting dari grouping endpoint

---

## Penutup

Jika ragu:

Pisahkan domain terlebih dahulu, baru pikirkan endpoint.

Karena endpoint bisa berubah, domain tidak.
