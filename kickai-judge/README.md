# KickAI Judge

AI-асистент для суддівства в кікбоксингу / AI Assistant for Kickboxing Judging

## Огляд / Overview

KickAI Judge — це інноваційна система на основі штучного інтелекту, яка аналізує поєдинки кікбоксингу за допомогою комп'ютерного зору. Система надає об'єктивну статистику ударів, рекомендації щодо переможця та відеодокази ключових моментів.

KickAI Judge is an innovative AI-powered system that analyzes kickboxing matches using computer vision. The system provides objective strike statistics, winner recommendations, and video evidence of key moments.

## Особливості / Features

- 🎯 **Аналіз в реальному часі** / Real-time analysis
- 📊 **Детальна статистика** / Detailed statistics  
- 🎥 **Відеозапис поєдинків** / Match video recording
- ⚖️ **Об'єктивне оцінювання** / Objective scoring
- 📱 **Мобільний додаток** / Mobile application
- 🌐 **Підтримка української та англійської мов** / Ukrainian and English support

## Технології / Tech Stack

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Component library
- **Recharts** - Data visualization

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database (local development)
- **WebSocket** - Real-time communication
- **OpenCV** - Computer vision (planned)
- **TensorFlow/PyTorch** - Machine learning (planned)

## Структура проекту / Project Structure

```
kickai-judge/
├── app/                    # Next.js app directory
│   ├── judge/             # Judge interface pages
│   ├── arena/             # Arena display pages
│   ├── demo/              # Demo pages
│   └── pricing/           # Pricing pages
├── backend/               # Backend services
│   ├── api/               # API routes
│   ├── services/          # Business logic
│   ├── models/            # Data models
│   ├── database/          # Database utilities
│   ├── cv-engine/         # Computer vision engine
│   ├── middleware/        # Express middleware
│   └── utils/             # Utility functions
├── components/            # React components
├── types/                 # TypeScript type definitions
├── lib/                   # Shared utilities
├── hooks/                 # Custom React hooks
├── public/                # Static assets
├── uploads/               # Video uploads
├── clips/                 # Generated video clips
└── data/                  # Database files
```

## Встановлення / Installation

1. **Клонування репозиторію / Clone repository**
```bash
git clone <repository-url>
cd kickai-judge
```

2. **Встановлення залежностей / Install dependencies**
```bash
npm install
```

3. **Налаштування змінних середовища / Environment setup**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. **Запуск в режимі розробки / Development mode**
```bash
# Frontend only
npm run dev

# Backend only  
npm run dev:backend

# Both frontend and backend
npm run dev:all
```

## Скрипти / Scripts

- `npm run dev` - Запуск frontend в режимі розробки
- `npm run dev:backend` - Запуск backend в режимі розробки  
- `npm run dev:all` - Запуск frontend та backend одночасно
- `npm run build` - Збірка frontend для продакшену
- `npm run build:backend` - Збірка backend для продакшену
- `npm run start` - Запуск frontend в продакшені
- `npm run start:backend` - Запуск backend в продакшені
- `npm run test` - Запуск тестів
- `npm run lint` - Перевірка коду

## API Endpoints

### Matches
- `GET /api/matches` - Отримати список поєдинків
- `POST /api/matches` - Створити новий поєдинок
- `GET /api/matches/:id` - Отримати поєдинок за ID
- `PUT /api/matches/:id` - Оновити поєдинок
- `DELETE /api/matches/:id` - Видалити поєдинок

### Analysis
- `POST /api/analysis` - Запустити аналіз відео
- `GET /api/analysis/:matchId` - Отримати результати аналізу
- `GET /api/analysis/:matchId/statistics` - Отримати статистику

### Clips
- `GET /api/clips/:matchId` - Отримати кліпи поєдинку
- `POST /api/clips/generate` - Згенерувати кліп
- `GET /api/clips/:id/download` - Завантажити кліп

### Users
- `POST /api/users/register` - Реєстрація користувача
- `POST /api/users/login` - Авторизація
- `GET /api/users/profile` - Профіль користувача
- `PUT /api/users/profile` - Оновити профіль

## WebSocket Events

- `match-update` - Оновлення поєдинку
- `round-update` - Оновлення раунду
- `event` - Нова подія (удар, порушення)
- `statistics` - Оновлена статистика
- `system-status` - Статус системи

## Розробка / Development

### Додавання нових компонентів / Adding Components
```bash
# Create new UI component
touch components/ui/new-component.tsx

# Create new page
touch app/new-page/page.tsx
```

### Додавання API маршрутів / Adding API Routes
```bash
# Create new API route
touch backend/api/new-route.ts
```

### Тестування / Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- --testPathPattern=validation
```

## Конфігурація / Configuration

### Змінні середовища / Environment Variables
```env
# Database
DATABASE_PATH=./data/kickai-judge.db

# API
API_PORT=3001
FRONTEND_URL=http://localhost:3000

# JWT
JWT_SECRET=your-secret-key

# External APIs
XAI_API_KEY=your-xai-api-key
XAI_API_URL=https://api.x.ai

# File Upload
MAX_FILE_SIZE=2147483648  # 2GB
UPLOAD_PATH=./uploads
CLIPS_PATH=./clips
```

## Ліцензія / License

Цей проект розповсюджується під ліцензією MIT. Дивіться файл [LICENSE](LICENSE) для деталей.

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Підтримка / Support

Для питань та підтримки звертайтеся:
- Email: support@kickai-judge.com
- GitHub Issues: [Create an issue](../../issues)

For questions and support:
- Email: support@kickai-judge.com  
- GitHub Issues: [Create an issue](../../issues)