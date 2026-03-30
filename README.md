# AI Order Intelligence System

A production-ready Next.js 16 SaaS dashboard with backend API integration and workflow automation.

## 🚀 Features

- **AI-Powered Order Management**: Automated risk assessment and decision making
- **Real-time Dashboard**: Live order tracking with filters
- **Manual Override**: Approve, cancel, or retry orders manually
- **Modern UI/UX**: Clean SaaS interface with Tailwind CSS
- **Authentication**: Backend-based user authentication
- **API Integration**: Full REST API with webhook support
- **Responsive Design**: Works on all devices

## 🛠 Tech Stack

- **Frontend**: Next.js 16 (App Router + Turbopack)
- **Styling**: Tailwind CSS
- **Backend**: Node.js API (localhost:5000)
- **Database**: PostgreSQL (via backend)
- **Automation**: Workflow automation
- **Deployment**: Vercel-ready

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd AI-Order-Intelligence-System/dashboard

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your backend API URL

# Run development server
npm run dev
```

## 🔧 Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🚀 Deployment

### Vercel Deployment

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📊 API Endpoints

- `GET /api/orders` - Fetch all orders
- `GET /api/orders/[id] - Fetch single order
- `PATCH /api/orders/[id] - Update order status
- `POST /api/retry` - Retry failed order
- `POST /api/new-order` - Create new order

## 🔐 Authentication

- Login: `/login`
- Signup: `/signup`
- Protected routes: `/orders`, `/orders/[id]`

## 🎨 Design System

- **Primary**: #0B1F3A
- **Accent**: #00E5FF
- **Success**: #22C55E
- **Background**: #F5F7FA
- **Typography**: Inter font

## 🔄 Workflow

1. New order created → Backend API
2. Backend processes → AI analysis
3. Risk assessment → Decision made
4. Dashboard updated → Real-time display
5. Manual override available when needed

## 🧪 Testing

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint
```

## 📝 TODO

- [ ] Implement complete backend authentication
- [ ] Add comprehensive error handling
- [ ] Implement order analytics
- [ ] Add email notifications
- [ ] Create admin dashboard

## 📄 License

MIT License - see LICENSE file for details
