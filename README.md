<p align="center">
  <img src="https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</p>

<h1 align="center">🚛 LogiSaaS ERP</h1>

<p align="center">
  <strong>A Modern Multi-Tenant Logistics Management Platform</strong>
</p>

<p align="center">
  <em>Built with Laravel, React, and Real-Time WebSockets</em>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#installation">Installation</a> •
  <a href="#usage">Usage</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#roadmap">Roadmap</a>
</p>

---

## 📋 Overview

**LogiSaaS** is a high-performance, multi-tenant SaaS platform designed for logistics companies. It enables multiple independent organizations (tenants) to manage their entire supply chain—including fleet tracking, driver assignments, inventory management, and delivery lifecycle—within a single, secure environment.

### 🎯 Key Highlights

- **🏢 Multi-Tenancy** - Complete data isolation between companies
- **🚚 Fleet Management** - Track and manage your vehicle fleet
- **👷 Driver Registry** - Comprehensive driver management system
- **📦 Inventory Control** - Real-time stock monitoring
- **📊 Analytics Dashboard** - Beautiful charts and KPI tracking
- **⚙️ Database Management** - Built-in admin tools

---

## ✨ Features

### Multi-Tenancy Engine
```
┌─────────────────────────────────────────────────────────────┐
│                     LogiSaaS Platform                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  Tenant A   │  │  Tenant B   │  │  Tenant C   │         │
│  │  (Company)  │  │  (Company)  │  │  (Company)  │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│         ↓                ↓                ↓                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │            Shared Database with Isolation            │   │
│  │         (tenant_id scoping on all queries)          │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Dashboard Features
| Feature | Description |
|---------|-------------|
| 📈 Revenue Analytics | Real-time revenue tracking with area charts |
| 🚛 Fleet Overview | Vehicle status monitoring and management |
| 👥 Driver Management | Track driver assignments and availability |
| 📦 Inventory Tracking | Stock levels with low-stock alerts |
| ⚡ Activity Feed | Real-time activity monitoring |

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Laravel 11** | PHP Framework |
| **MySQL/SQLite** | Database |
| **Laravel Reverb** | WebSocket Server |
| **Eloquent ORM** | Database Abstraction |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI Library |
| **Vite** | Build Tool |
| **Tailwind CSS** | Styling |
| **Redux Toolkit** | State Management |
| **Recharts** | Data Visualization |
| **Framer Motion** | Animations |
| **Lucide React** | Icons |

---

## 🚀 Installation

### Prerequisites

- PHP >= 8.2
- Composer
- Node.js >= 20
- MySQL (or SQLite for development)

### Backend Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/logisaas.git
cd logisaas

# Navigate to backend
cd backend

# Install dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Run migrations and seed
php artisan migrate --seed

# Start the server
php artisan serve
```

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 💻 Usage

### Running the Application

1. **Start Backend** (Terminal 1):
   ```bash
   cd backend && php artisan serve
   ```

2. **Start Frontend** (Terminal 2):
   ```bash
   cd frontend && npm run dev
   ```

3. **Access the Application**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:8000`

### Default Users

| Email | Password | Tenant |
|-------|----------|--------|
| sandun@swift.com | password | Swift Logistics |
| admin@global.com | password | Global Cargo |

---

## 🏗️ Architecture

### Project Structure

```
logisaas/
├── backend/                    # Laravel Backend
│   ├── app/
│   │   ├── Http/Controllers/   # API Controllers
│   │   ├── Models/             # Eloquent Models
│   │   ├── Traits/             # BelongsToTenant
│   │   └── Middleware/         # TenantMiddleware
│   ├── database/
│   │   ├── migrations/         # Database Schemas
│   │   └── seeders/            # Sample Data
│   └── routes/
│       └── api.php             # API Routes
│
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── components/ui/      # Reusable Components
│   │   ├── layouts/            # Dashboard Layout
│   │   ├── pages/              # Page Components
│   │   └── lib/                # Utilities
│   └── tailwind.config.js      # Design System
│
└── README.md
```

### Multi-Tenancy Implementation

The platform uses a **Shared Database with Isolated Scopes** approach:

```php
// BelongsToTenant Trait - Automatic Query Filtering
trait BelongsToTenant
{
    protected static function bootBelongsToTenant()
    {
        static::addGlobalScope('tenant', function (Builder $builder) {
            $builder->where('tenant_id', session('tenant_id'));
        });
    }
}
```

---

## 🗺️ Roadmap

| Phase | Status | Description |
|-------|--------|-------------|
| Phase 1 | ✅ Complete | Tenant Onboarding & Multi-tenancy |
| Phase 2 | ✅ Complete | Fleet, Driver & Inventory Management |
| Phase 3 | 🔄 In Progress | Real-Time WebSocket Integration |
| Phase 4 | ✅ Complete | React Dashboard & UI |
| Phase 5 | 📋 Planned | Docker & AWS Deployment |

---

## 📄 API Endpoints

### Fleet Management
```http
GET    /api/fleet          # List all vehicles
POST   /api/fleet          # Create vehicle
PUT    /api/fleet/:id      # Update vehicle
DELETE /api/fleet/:id      # Delete vehicle
```

### Driver Management
```http
GET    /api/drivers        # List all drivers
POST   /api/drivers        # Create driver
PUT    /api/drivers/:id    # Update driver
DELETE /api/drivers/:id    # Delete driver
```

### Inventory Management
```http
GET    /api/inventory      # List all items
POST   /api/inventory      # Create item
PUT    /api/inventory/:id  # Update item
DELETE /api/inventory/:id  # Delete item
```

### Database Management
```http
GET    /api/settings/database/stats    # Get statistics
POST   /api/settings/database/migrate  # Run migrations
POST   /api/settings/database/seed     # Seed database
POST   /api/settings/database/reset    # Reset database
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Sandun Perera**  
Lead Software Engineer

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourprofile)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername)

---

<p align="center">
  Made with ❤️ for the Logistics Industry
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/Version-1.0.0-blue?style=flat-square" alt="Version" />
</p>
#   f u l l - s t a c k - i n v e n t r y - m a n e g e m e n t - s y s t e m  
 