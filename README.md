# SwiftRise Boilerplate API - NestJS

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">
  A production-ready NestJS boilerplate with best practices and comprehensive project structure.
</p>

<p align="center">
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
  <a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
</p>

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm i

# 2. Setup environment
cp .env.example .env
# Edit .env with your database credentials


# 3. Run the application
npm run start:dev

# 4. Visit Swagger documentation
# http://localhost:3000/api/docs
```

---

## ✨ Features

- ✅ **Modular Architecture** - Clean separation of concerns with versioned APIs
- ✅ **Type Safety** - Full TypeScript implementation
- ✅ **Database Ready** - TypeORM with migration support
- ✅ **Authentication & Authorization** - JWT with permission-based guards
- ✅ **Validation** - Class-validator for all inputs with custom validators
- ✅ **API Documentation** - Swagger/OpenAPI auto-generated docs
- ✅ **Error Handling** - Global exception filters with standardized responses
- ✅ **Security** - CORS, rate limiting, internal service guards
- ✅ **Logging** - Winston logger configuration ready
- ✅ **Caching** - Cache manager support
- ✅ **Helpers** - DateTime, String, CSV utilities
- ✅ **Testing Ready** - Jest configuration included

---

## 📁 Project Structure

```
src/
├── config/                    # Configuration files
│   ├── database.config.ts    # Database settings
│   ├── jwt.config.ts         # JWT authentication
│   ├── swagger.config.ts     # API documentation
│   ├── cors.config.ts        # CORS settings
│   ├── winston.config.ts     # Logging
│   ├── throttler.config.ts   # Rate limiting
│   ├── validation.config.ts  # Validation rules
│   └── cache.config.ts       # Caching
│
├── database/                  # Database layer
│   ├── migrations/           # TypeORM migrations
│   └── data-source.ts        # TypeORM configuration
│
├── helpers/                   # Utility helpers
│   ├── datetime.helpers.ts   # Date/time utilities
│   ├── string.helpers.ts     # String manipulation
│   └── csv.helper.ts         # CSV operations
│
├── common/                    # Shared modules
│   ├── decorators/           # @Auth, @Permissions
│   ├── dto/                  # WebResponse, Pagination
│   ├── exceptions/           # Custom exceptions
│   ├── filters/              # Error filter
│   ├── guards/               # Permission, Internal guards
│   ├── middlewares/          # Auth middleware
│   ├── subscribers/          # Audit log subscriber
│   ├── utils/                # Case utilities
│   └── validators/           # Custom validators
│
├── types/                     # TypeScript definitions
│   └── express.d.ts
│
├── v1/                        # API Version 1
│   ├── utility/              # Health check module
│   └── [your-modules]/       # Add your modules here
│
├── app.module.ts
└── main.ts
```

---

## 🛠️ Installation

### Prerequisites

- Node.js (v18+)
- MySQL
- Redis

### Install Dependencies
```bash
npm install @nestjs/config @nestjs/typeorm typeorm pg
npm install @nestjs/swagger class-validator class-transformer
npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt
npm install date-fns csv-parse csv-stringify dotenv
npm install @nestjs/cache-manager cache-manager @nestjs/throttler
npm install nest-winston winston
npm install -D @types/bcrypt @types/passport-jwt @types/node
```

---

## ⚙️ Configuration

1. Copy environment template:
```bash
cp .env.example .env
```

2. Update `.env` with your settings:
```env
NODE_ENV=development
PORT=3000

DB_TYPE=mysql
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=swiftrise

JWT_SECRET=your-secret-key
```

See `.env.example` for all available options.

---

## 🏃 Running the Application

```bash
# Development (with hot-reload)
npm run start:dev

# Debug mode
npm run start:debug

# Production
npm run build
npm run start:prod
```

Application will be running on:
- **API**: http://localhost:3000
- **Swagger Docs**: http://localhost:3000/api/docs

---

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode
npm run test:watch
```

---

## 🗃️ Database

### Migrations

```bash
# Generate migration
npm run typeorm migration:generate -- -n MigrationName

# Run migrations
npm run typeorm migration:run

# Revert migration
npm run typeorm migration:revert
```

---

## 📝 Creating a New Module

Example: Users module

```bash
# Generate module files
nest g module v1/users
nest g controller v1/users
nest g service v1/users

# Create folders
mkdir src/v1/users/entities
mkdir src/v1/users/dto
```

See **[QUICKSTART.md](./QUICKSTART.md)** for complete example.

---

## 🔒 Security Features

- ✅ JWT Authentication
- ✅ Permission-based Authorization
- ✅ CORS Configuration
- ✅ Rate Limiting (Throttler)
- ✅ Input Validation
- ✅ SQL Injection Protection (TypeORM)
- ✅ XSS Protection
- ✅ Internal Service Guard

---

## 📊 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "errors": [ ... ]
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

### Paginated Response
```json
{
  "success": true,
  "message": "Success",
  "errors": [ ... ],
  "data": {
    "data": [...],
    "meta": {
      "page": 1,
      "limit": 10,
      "totalItems": 100,
      "totalPages": 10,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

---

## 🎯 Module Structure Pattern

Each module follows this consistent pattern:

```
v1/[module-name]/
├── entities/                  # Database entities
│   └── [entity].entity.ts
├── dto/                       # Data Transfer Objects
│   ├── create-[module].dto.ts
│   ├── update-[module].dto.ts
│   ├── [module]-list.dto.ts
│   └── [module]-detail.dto.ts
├── [module].controller.ts     # Routes & HTTP layer
├── [module].service.ts        # Business logic
└── [module].module.ts         # Module definition
```

### Example: Creating Users Module

```typescript
// 1. Entity (entities/user.entity.ts)
@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;
}

// 2. DTO (dto/create-user.dto.ts)
export class CreateUserDto {
  @IsEmail()
  @ApiProperty()
  email: string;

  @IsString()
  @ApiProperty()
  name: string;
}

// 3. Service (users.service.ts)
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateUserDto): Promise<User> {
    const user = this.userRepository.create(dto);
    return await this.userRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return await this.userRepository.find();
  }
}

// 4. Controller (users.controller.ts)
@ApiTags('users')
@Controller('v1/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    return WebResponseDto.success(user, 'User created');
  }

  @Get()
  async findAll() {
    const users = await this.usersService.findAll();
    return WebResponseDto.success(users);
  }
}
```

---

## 🎯 Best Practices Included

- ✅ Modular architecture with clear separation
- ✅ SOLID principles applied
- ✅ Dependency injection throughout
- ✅ DTO pattern for type safety & validation
- ✅ Repository pattern for database access
- ✅ Global error handling
- ✅ Request/Response logging ready
- ✅ API versioning support
- ✅ Auto-generated Swagger documentation
- ✅ Environment-based configuration

---

## 🔧 Available Helpers

### DateTime Helper
```typescript
import { DateTimeHelper } from '@/helpers/datetime.helpers';

DateTimeHelper.format(new Date(), 'yyyy-MM-dd');
DateTimeHelper.addDays(new Date(), 7);
DateTimeHelper.diffInDays(date1, date2);
```

### String Helper
```typescript
import { StringHelper } from '@/helpers/string.helpers';

StringHelper.slugify('Hello World'); // 'hello-world'
StringHelper.truncate(text, 100);
StringHelper.capitalize('hello');
StringHelper.maskEmail('user@example.com');
```

### CSV Helper
```typescript
import { CsvHelper } from '@/helpers/csv.helper';

const data = CsvHelper.parse(csvContent);
const csv = CsvHelper.stringify(data);
```

---

## 📦 Built With

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [TypeORM](https://typeorm.io/) - ORM for TypeScript
- [PostgreSQL](https://www.postgresql.org/) - Database
- [Swagger](https://swagger.io/) - API documentation
- [Jest](https://jestjs.io/) - Testing framework
- [Class Validator](https://github.com/typestack/class-validator) - Validation
- [Passport](http://www.passportjs.org/) - Authentication

---

## 📄 Scripts

```bash
# Development
npm run start:dev          # Start with hot-reload
npm run start:debug        # Start with debugging

# Build
npm run build              # Build for production
npm run start:prod         # Run production build

# Testing
npm run test               # Run unit tests
npm run test:e2e           # Run e2e tests
npm run test:cov           # Test coverage
npm run test:watch         # Watch mode

# Code Quality
npm run lint               # Run ESLint
npm run format             # Format with Prettier

# Database
npm run typeorm migration:generate -- -n MigrationName
npm run typeorm migration:run
npm run typeorm migration:revert
```

---

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

Ensure all required environment variables are set in production:
- `NODE_ENV=production`
- `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DATABASE`
- `JWT_SECRET` (use strong secret)
- `CORS_ORIGIN` (set allowed origins)
