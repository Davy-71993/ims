# Inventory Management System (IMS) - Training Platform

A comprehensive inventory management system designed for training purposes, suitable for military barracks, colleges, and similar institutions.

## Features

### Three User Roles

1. **Super Admin**
   - Complete system oversight
   - Approve/reject delivery requests
   - View comprehensive analytics and reports
   - Monitor all inventory activities
   - Access to all system features

2. **Inventory Manager (Log Officer)**
   - Manage inventory items (add, edit, update)
   - Monitor stock levels and alerts
   - Create delivery requests
   - Track low stock items
   - Generate stock reports

3. **Delivery Officer**
   - View assigned deliveries
   - Update delivery status (approved → in-transit → delivered)
   - Track delivery history
   - Access delivery guidelines
   - Manage logistics operations

### Key Capabilities

- **Real-time Dashboard**: Role-specific dashboards with relevant metrics
- **Inventory Tracking**: Track food, fuel, machinery, vehicle parts, tools, and more
- **Stock Alerts**: Automatic low stock notifications
- **Delivery Management**: Complete delivery request and approval workflow
- **Data Visualization**: Charts and graphs using Recharts
- **Activity Logging**: Comprehensive audit trail of all actions
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4 (native HTML elements, no shadcn)
- **Charts**: Recharts
- **Language**: TypeScript
- **Authentication**: Session-based (demo mode)

## Getting Started

### Demo Users

The system includes three demo users for testing:

1. **Colonel James Mitchell** - Super Admin
2. **Captain Sarah Chen** - Inventory Manager
3. **Lieutenant Marcus Johnson** - Delivery Officer

### Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Run development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000)

### Usage

1. Select a user role from the login page
2. Explore the role-specific dashboard
3. Test various features (add items, create requests, approve deliveries)
4. View charts and analytics
5. Check activity logs

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx                    # Login page
│   ├── super-admin/                # Super admin dashboard
│   ├── inventory-manager/          # Inventory manager dashboard
│   ├── delivery-officer/           # Delivery officer dashboard
│   └── globals.css                 # Global styles with orange theme
├── components/                     # Reusable components
│   ├── stat-card.tsx
│   ├── status-badge.tsx
│   ├── data-table.tsx
│   ├── dialog.tsx
│   ├── chart-card.tsx
│   ├── activity-feed.tsx
│   ├── alert-banner.tsx
│   └── loading-spinner.tsx
├── lib/
│   ├── auth.ts                     # Authentication utilities
│   └── inventory-data.ts           # Demo data and types
└── README.md
\`\`\`

## Features by Role

### Super Admin Dashboard
- Total items, low stock alerts, pending approvals, total value
- Inventory distribution by category (pie chart)
- Stock levels vs minimum (bar chart)
- Delivery request status (bar chart)
- Pending approval management
- Recent activity feed

### Inventory Manager Dashboard
- Total items, low stock count, pending requests
- Stock level trend (line chart)
- Items by category (bar chart)
- Low stock alerts with restock requests
- Full inventory table with search and filters
- Add/edit item dialogs

### Delivery Officer Dashboard
- Ready for pickup, in transit, completed counts
- Delivery status distribution (pie chart)
- Weekly delivery activity (bar chart)
- Delivery cards with status updates
- Delivery guidelines
- Detailed delivery information

## Design System

- **Primary Color**: Orange (#ea580c)
- **Typography**: Geist Sans and Geist Mono
- **Theme**: Dark institutional aesthetic
- **Components**: Native HTML elements styled with Tailwind CSS
- **Spacing**: Consistent padding and margins using Tailwind scale
- **Borders**: Subtle borders with rounded corners

## Training Use Cases

This system is ideal for:
- Military logistics training
- College supply chain management courses
- Warehouse management training
- Inventory control certification programs
- Supply chain simulation exercises

## Notes

- This is a **training/demo system** with dummy data
- No real database connection (uses in-memory data)
- Session-based authentication (no passwords required)
- All actions are simulated (no actual data persistence)
- Designed for educational and demonstration purposes

## Future Enhancements

Potential additions for production use:
- Real database integration (PostgreSQL, MySQL)
- Actual authentication system
- Email notifications
- PDF report generation
- Barcode/QR code scanning
- Mobile app version
- Multi-language support
- Advanced analytics and forecasting

## License

This project is for training and educational purposes.
