# 🏢 Orgchart - Firemní struktura

MVP aplikace pro zobrazení a správu firemní organizační struktury.

## 🚀 Technologie

- **Frontend:** Next.js 14 (App Router) + React
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Auth:** NextAuth.js (Google OAuth)
- **Orgchart:** ReactFlow
- **Icons:** Lucide React

## 📋 Vlastnosti

### Pro všechny uživatele (Návštěvníci)
- ✅ Interaktivní vizualizace orgchartu (strom/pavouk)
- ✅ Pan/Zoom/Fit-to-screen
- ✅ Vyhledávání osob se zvýrazněním
- ✅ Detail osoby (modal s kontakty a hierarchií)
- ✅ Barevné rozlišení týmů

### Pro administrátory
- ✅ Správa osob (CRUD)
- ✅ Správa týmů/divizí (CRUD)
- ✅ Automatická detekce cyklů v hierarchii
- ✅ Role-based access control

## 🏗️ Struktura projektu

```
/app
  /page.tsx              # Hlavní stránka s orgchartem
  /layout.tsx            # Root layout
  /admin                 # Admin panel
    /page.tsx            # Dashboard
    /people/page.tsx     # Správa osob
    /teams/page.tsx      # Správa týmů
  /api
    /auth/[...nextauth]  # NextAuth API
    /orgchart            # GET celé struktury
    /people              # CRUD pro osoby
    /teams               # CRUD pro týmy
/components
  /orgchart
    /OrgChart.tsx        # ReactFlow komponenta
    /PersonNode.tsx      # Custom node
    /PersonDetail.tsx    # Detail modal
  /Header.tsx            # Navigace
  /providers.tsx         # Session provider
/lib
  /db.ts                 # Prisma client
  /auth.ts               # NextAuth config
  /hierarchy-validator.ts # Validace cyklů
/prisma
  /schema.prisma         # DB schéma
  /seed.ts               # Demo data (20 osob)
```

## 🛠️ Instalace a spuštění

### 1. Klonování a instalace

```bash
git clone <repo-url>
cd productizer
npm install
```

### 2. Nastavení databáze

Vytvořte `.env` soubor:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/orgchart?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-change-in-production"

# Google OAuth (získat z Google Cloud Console)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 3. Inicializace databáze

```bash
# Vygenerovat Prisma Client
npm run db:generate

# Vytvořit databázové tabulky
npm run db:push

# Naplnit demo daty (volitelné)
npm run db:seed
```

### 4. Spuštění dev serveru

```bash
npm run dev
```

Aplikace běží na `http://localhost:3000`

## 👥 Testovací účty

Po seeding jsou vytvořeny tyto účty:

- **Admin:** admin@orgchart.com
- **Viewer:** viewer@orgchart.com

První uživatel, který se přihlásí přes Google OAuth, automaticky získá ADMIN práva.

## 🗄️ Databázové schéma

### User
- Role: ADMIN | VIEWER
- Google OAuth integrace

### Person
- Základní info (jméno, email, telefon, LinkedIn)
- Fotka (URL)
- Job title
- Vztah k týmu (`teamId`)
- Vztah k managerovi (`managerId`)
- Soft delete (`isActive`)

### Team
- Název, barva
- Hierarchie (`parentTeamId`)

## 🔒 Bezpečnost

- Session-based autentizace (NextAuth.js)
- Role-based access control (middleware)
- Validace hierarchie (detekce cyklů)
- API endpointy chráněny autentizací

## 📊 Výkon

Optimalizováno pro 150-200 osob:
- Server-side rendering (RSC)
- ReactFlow s optimalizovaným layoutem
- Efektivní databázové queries (Prisma)

## 🚀 Deployment

### Vercel (doporučeno)

1. Push do Git repozitáře
2. Import v Vercel dashboardu
3. Přidat environment variables
4. Deploy!

### Database

Doporučené služby:
- **Vercel Postgres** (integrace s Vercel)
- **Supabase** (free tier)
- **Railway** (PostgreSQL hosting)

## 📝 Další vývoj (nice-to-have)

- [ ] Import/export CSV
- [ ] Export orgchartu do PNG/PDF
- [ ] Filtrace podle týmu/divize
- [ ] Audit log změn
- [ ] Email notifications
- [ ] Dark mode
- [ ] Mobilní optimalizace

## 🤝 Přispívání

1. Fork repozitář
2. Vytvoř feature branch (`git checkout -b feature/nova-vlastnost`)
3. Commit změny (`git commit -m 'Přidání nové vlastnosti'`)
4. Push do branch (`git push origin feature/nova-vlastnost`)
5. Otevři Pull Request

## 📄 Licence

MIT

---

**Vytvořeno s ❤️ jako MVP pro interní použití**
