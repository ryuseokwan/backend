# PLAN: Content Management System (CMS) for Articles

## 🎯 Goal Description
Create a scalable, feature-driven backend for a Content Management System (CMS) focused on articles. The implementation will strictly follow the domain-driven architecture and NestJS enterprise standards defined in `Standarized.md` and use Context7 best practices for NestJS modularization and database integration.

## 🛠️ Confirmed Architecture Details
> [!NOTE]
> - **Authentication**: Implementing Role-Based Access Control (RBAC) supporting `AUTHOR` and `ADMIN` roles.
> - **Database ORM**: Prisma ORM with PostgreSQL.
> - **Drafting & Publishing**: The Article domain will support lifecycle states (`DRAFT`, `REVIEW`, `PUBLISHED`, `ARCHIVED`).
> - **Media Handling**: Best practice implemented using a dedicated `Media` domain for handling file uploads (images/thumbnails).

---

## 🏗️ Proposed Changes & Architecture

The architecture will be structured into distinct domains (Features) following the strict "1 Domain = 1 Feature" rule. Cross-feature communication will only occur at the Use-Case layer.

### 1. Global Setup (`src/core/` & `src/shared/`)
- **Core Module**: Prisma ORM connection for PostgreSQL, global exception filters, JWT Auth guards, RBAC guards (`RolesGuard`), and interceptors.
- **Shared Module**: Utilities for pagination, constants (e.g., Article Status Enums: `DRAFT`, `PUBLISHED`), and generic helper functions.

---

### 2. Feature: Article (`src/features/article/`)
The core domain managing article content.

- **[NEW] Entities**: `Article` model.
- **[NEW] Repositories**: `ArticleRepository` to handle database queries.
- **[NEW] Services**: `ArticleService` for core business rules (e.g., verifying status transitions).
- **[NEW] Use-Cases**:
  - `CreateArticleUseCase`: Orchestrates saving a draft article and assigning author/tags.
  - `UpdateArticleStatusUseCase`: Handles state transitions (Draft -> Review -> Published).
  - `GetArticlesUseCase`: List articles with pagination and status filtering.
  - `GetArticleByIdUseCase`: Detail view.
- **[NEW] Controllers**: `ArticleController` for routing and DTO validation.
- **[NEW] DTOs**: `CreateArticleDto`, `UpdateArticleDto`, `ArticleResponseDto`.

---

### 3. Feature: Category (`src/features/category/`)
Domain managing article taxonomy.

- **[NEW] Entities**: `Category` model.
- **[NEW] Repositories**: `CategoryRepository`.
- **[NEW] Services**: `CategoryService`.
- **[NEW] Use-Cases**: `CreateCategoryUseCase`, `GetCategoriesUseCase`.
- **[NEW] Controllers**: `CategoryController`.

---

### 4. Feature: Tag (`src/features/tag/`)
Domain managing free-form tags for articles.

- **[NEW] Entities**: `Tag` model.
- **[NEW] Repositories**: `TagRepository`.
- **[NEW] Services**: `TagService` (creates non-existent tags automatically).
- **[NEW] Controllers**: `TagController` (for autocomplete/suggestions).

---

### 5. Feature: Author / Profile (`src/features/author/` or `src/features/profile/`)
Domain managing the article creators.

- **[NEW] Entities**: `Author` model (or integration with existing `Profile`).
- **[NEW] Repositories**: `AuthorRepository`.
- **[NEW] Services**: `AuthorService`.

---

### 6. Feature: Media (`src/features/media/`)
Domain managing image/thumbnail uploads and best-practice storage.

- **[NEW] Entities**: `Media` model (stores URL, size, mime type).
- **[NEW] Repositories**: `MediaRepository`.
- **[NEW] Services**: `MediaStorageService` (handles actual file I/O or S3 uploading) and `MediaService`.
- **[NEW] Use-Cases**: `UploadMediaUseCase`.
- **[NEW] Controllers**: `MediaController` (handles multipart/form-data).

---

## 🔄 Layer Flow Example (Article Creation)
Following `Standarized.md` principles, a complex operation like creating an article with categories and tags will flow as:
```text
ArticleController (Validates CreateArticleDto)
   ↓
CreateArticleUseCase (Orchestrator)
   ├── CategoryService (Verify categories exist)
   ├── TagService (Get or create tags)
   └── ArticleService (Apply business rules)
        ↓
ArticleRepository (Save to DB)
```

## ✅ Verification Plan

### Automated Tests
- Unit Tests for each Use-Case following the co-located testing template pattern (e.g., `create-article.use-case.spec.ts`).
- Service unit tests for domain business logic.

### Manual Verification
- Swagger UI / Postman testing for CRUD operations.
- Ensure strict separation of concerns: Verify no controller contains business logic, and no repository calls another feature's repository.
