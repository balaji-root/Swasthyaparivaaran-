# 🧠 Swasthyaparivaaran - AI-Powered Mental Health Assessment Platform

## 📋 Comprehensive Project Documentation

> **Swasthyaparivaaran** is an advanced, AI-powered mental health assessment and wellness platform designed to provide compassionate, evidence-based mental health support. Built with modern web technologies and powered by Google Gemini AI, this platform offers comprehensive mental health screening, personalized wellness analysis, and AI-driven companion support.

[![Deploy with Vercel](https://vercel.com/button)](https://swasthyaparivaaran.vercel.app/)

---


## 🎯 Project Overview

### What is Swasthyaparivaaran?

Swasthyaparivaaran (meaning "Health Family" in Sanskrit) is a comprehensive digital mental health platform that combines:

- **Evidence-based mental health assessments** using standardized clinical screening tools
- **AI-powered analysis** for personalized insights and recommendations
- **Wellness tracking** with comprehensive health report generation
- **AI companion chatbot** for ongoing mental health support (optional RAG-powered feature)
- **Secure user management** with encrypted data storage and row-level security

### Mission & Purpose

This platform aims to:
- Make mental health screening accessible and stigma-free
- Provide immediate, AI-powered insights into mental well-being
- Track mental health progress over time
- Offer evidence-based resources and recommendations
- Create a safe, private space for mental health self-assessment

### Target Users

- Individuals seeking to understand their mental health
- People tracking their mental wellness journey
- Healthcare providers for preliminary screening
- Researchers studying mental health trends (with proper consent)

---

## ✨ Key Features

### 🩺 Mental Health Assessments

The platform includes **6 validated clinical screening tools**:

#### 1. **Depression Assessment (PHQ-9)**
- **Patient Health Questionnaire - 9 items**
- Screens for major depressive disorder
- 9 questions covering mood, interest, sleep, energy, etc.
- Severity levels: Minimal, Mild, Moderate, Moderately Severe, Severe
- Based on DSM-IV criteria

#### 2. **Anxiety Assessment (GAD-7)**
- **Generalized Anxiety Disorder - 7 items**
- Screens for generalized anxiety disorder
- 7 questions about worry, nervousness, and anxiety symptoms
- Severity levels: Minimal, Mild, Moderate, Severe
- Widely used in clinical and research settings

#### 3. **Bipolar Disorder Screening**
- **Mood Disorder Questionnaire (MDQ)**
- 12 questions about manic/hypomanic episodes
- Screens for bipolar I and II disorders
- Includes pattern and severity assessment
- Helps identify mood cycling patterns

#### 4. **PTSD Assessment (PCL-5)**
- **PTSD Checklist for DSM-5**
- 20 questions based on DSM-5 criteria
- Screens for post-traumatic stress disorder
- Covers intrusion, avoidance, cognition, and arousal symptoms
- Validated for trauma survivors

#### 5. **OCD Assessment (Y-BOCS)**
- **Yale-Brown Obsessive Compulsive Scale**
- 10 questions about obsessions and compulsions
- Assesses time spent, interference, distress, resistance, and control
- Gold standard for OCD severity measurement
- Helps differentiate OCD from other anxiety disorders

#### 6. **ADHD Screening (ASRS)**
- **Adult ADHD Self-Report Scale**
- 18 questions covering attention and hyperactivity
- Based on DSM-5 diagnostic criteria
- Screens for adult ADHD
- Includes inattention and hyperactivity/impulsivity subscales

### 🌟 Wellness Analyzer

**Comprehensive Health Report Generator** featuring:
- **Multi-dimensional assessment**: Physical, mental, sleep, diet, exercise
- **Personalized recommendations**: AI-generated action plans
- **BMI calculation** with health insights
- **Sleep quality analysis** with improvement tips
- **Dietary recommendations** based on preferences and health goals
- **Exercise plans** customized to fitness level and goals
- **Mental wellness strategies** for stress management and emotional health
- **Downloadable PDF reports** for tracking and sharing with healthcare providers

### 🤖 AI-Powered Features

#### Google Gemini AI Integration
- **Intelligent analysis** of test responses
- **Personalized recommendations** based on results
- **Context-aware insights** considering user history
- **Natural language processing** for chatbot interactions
- **Severity assessment** with clinical accuracy
- **Resource suggestions** tailored to individual needs

#### AI Companion Chatbot (Optional RAG Feature)
- **24/7 mental health support** with compassionate responses
- **RAG (Retrieval Augmented Generation)** for accurate, evidence-based answers
- **FAISS vector database** for semantic search of mental health knowledge
- **Context retention** for meaningful conversations
- **Crisis detection** with appropriate resource referrals
- **Privacy-focused** with no conversation logging (optional)

### 👤 User Management System

#### Authentication & Security
- **Supabase Authentication**: Secure email/password system
- **Email verification**: Optional confirmation for added security
- **Session management**: Persistent login with JWT tokens
- **Password reset**: Forgot password functionality
- **Protected routes**: Client-side authentication guards
- **Auto-refresh tokens**: Seamless session continuity

#### User Profiles
- **Personal information**: Name, date of birth, gender
- **Contact details**: Phone number for reminders
- **Emergency contact**: Support system information
- **Profile editing**: Update information anytime
- **Data privacy**: Full control over personal data

#### Test History & Progress Tracking
- **All test results saved**: Complete historical record
- **Progress visualization**: Track improvement over time
- **Result comparison**: See how scores change
- **Date-stamped entries**: Timeline of mental health journey
- **PDF export**: Download results for healthcare providers
- **Secure storage**: Encrypted database with RLS

---

## 🔐 Security & Privacy Features

### Data Security
- **Row Level Security (RLS)**: Users only access their own data
- **Data encryption**: At rest and in transit
- **HTTPS everywhere**: Secure communication
- **API key protection**: Environment-based secrets
- **No data sharing**: User data never sold or shared
- **GDPR compliant**: Right to data deletion

### Authentication Security
- **Bcrypt password hashing**: Industry-standard encryption
- **JWT token authentication**: Stateless, secure sessions
- **Rate limiting**: Protection against brute force
- **CORS configuration**: Controlled API access
- **Email verification**: Prevent fake accounts


### Privacy Measures
- **Anonymous analytics**: No PII in tracking
- **Minimal data collection**: Only essential information
- **User data ownership**: Full control and export capabilities
- **Transparent policies**: Clear privacy statements


---

## 🛠️ Technology Stack

### Frontend Technologies
#### **Next.js 16.0.8** (React Framework)
- **App Router**: Modern routing with server components
- **Server-side rendering (SSR)**: Fast initial page loads
- **Static generation**: Optimized performance
- **API routes**: Built-in backend endpoints
- **Image optimization**: Automatic responsive images
- **Code splitting**: Optimized bundle sizes

#### **React 19.2.1** (UI Library)
- **Component-based architecture**: Reusable, modular UI
- **Hooks**: Modern state management
- **Virtual DOM**: Efficient updates
- **JSX**: Intuitive component syntax
- **React Server Components**: Reduced client-side JS

#### **TailwindCSS 4.0** (Styling)
- **Utility-first CSS**: Rapid development
- **Custom design system**: Consistent theming
- **Responsive design**: Mobile-first approach
- **Dark mode support**: Automatic theme switching
- **PostCSS integration**: Modern CSS features
- **JIT compiler**: Optimized builds

#### **Lucide React** (Icons)
- **800+ icons**: Comprehensive icon library
- **Consistent design**: Unified look and feel
- **Tree-shakeable**: Only used icons included
- **Accessible**: ARIA labels and semantic HTML

### Backend Technologies

#### **Supabase** (Backend-as-a-Service)
- **PostgreSQL database**: Powerful relational database
- **Authentication**: Built-in auth with multiple providers
- **Row Level Security**: Database-level security
- **Real-time subscriptions**: Live data updates
- **Storage**: File uploads and CDN
- **Edge functions**: Serverless computing

#### **FastAPI** (Python API Framework - Optional)
- **High performance**: ASGI-based async framework
- **Type hints**: Better IDE support and validation
- **Automatic docs**: Interactive API documentation
- **Dependency injection**: Clean, testable code
- **WebSocket support**: Real-time communication

#### **Google Gemini AI**
- **Text generation**: AI-powered analysis
- **Embeddings**: Vector representations for RAG
- **Multi-modal**: Text and image understanding
- **Context window**: Large token capacity
- **Streaming**: Real-time response generation

### AI/ML Technologies

#### **FAISS** (Facebook AI Similarity Search)
- **Vector database**: Fast similarity search
- **CPU/GPU support**: Flexible deployment
- **Index optimization**: Memory-efficient storage
- **Batch processing**: Handle large datasets

#### **LangChain** (AI Orchestration)
- **Chain composition**: Complex AI workflows
- **Memory management**: Context retention
- **Tool integration**: Connect multiple AI services
- **Prompt templates**: Reusable prompt engineering

#### **Sentence Transformers**
- **Text embeddings**: Semantic similarity
- **Pre-trained models**: Quick deployment
- **Fine-tuning**: Custom domain adaptation
- **Batch processing**: Efficient computation

### Infrastructure & Deployment

#### **Vercel** (Frontend Hosting)
- **Edge network**: Global CDN
- **Serverless functions**: Automatic scaling
- **Preview deployments**: Every Git push
- **Analytics**: Performance monitoring
- **Automatic HTTPS**: SSL certificates
- **Zero-config deployment**: Git-based workflow

#### **Railway/Render** (Backend Hosting - Optional)
- **Container deployment**: Docker support
- **Auto-scaling**: Handle traffic spikes
- **Environment management**: Secure secrets
- **Database hosting**: Integrated data storage
- **Monitoring**: Real-time logs and metrics

### Development Tools

#### **Dependencies**
```json
{
  "@google/generative-ai": "^0.24.1",  // Gemini AI integration
  "@supabase/supabase-js": "^2.58.0",  // Supabase client
  "dotenv": "^17.2.1",                 // Environment variables
  "html2canvas": "^1.4.1",             // PDF screenshot
  "jspdf": "^3.0.2",                   // PDF generation
  "lucide-react": "^0.545.0",          // Icons
  "react-markdown": "^10.1.0",         // Markdown rendering
  "rehype-raw": "^7.0.0",              // HTML in markdown
  "rehype-sanitize": "^6.0.0"          // XSS protection
}
```

#### **Python Dependencies**
```
fastapi              // Web framework
uvicorn[standard]    // ASGI server
python-dotenv        // Environment variables
supabase             // Database client
faiss-cpu            // Vector search
langchain            // AI orchestration
sentence-transformers // Embeddings
google-generativeai  // Gemini AI
numpy                // Numerical computing
pydantic             // Data validation
```

---

## 🏗️ System Architecture

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER (Web Browser)                        │
│                  Desktop | Tablet | Mobile                       │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            │ HTTPS
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    VERCEL EDGE NETWORK (CDN)                     │
│                  • Global Content Delivery                       │
│                  • Automatic HTTPS/SSL                          │
│                  • DDoS Protection                              │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                   ┌────────┴────────┐
                   │                 │
                   ▼                 ▼
┌──────────────────────────┐  ┌──────────────────────────┐
│   NEXT.JS APP (Vercel)   │  │    SUPABASE (DaaS)       │
│  ──────────────────────  │  │  ──────────────────────  │
│                          │  │                          │
│  • Pages & Routes        │◄─┤  • PostgreSQL Database   │
│  • React Components      │  │  • Authentication        │
│  • API Routes            │  │  • Row Level Security    │
│  • Server Components     │  │  • Real-time Updates     │
│  • Client Components     │  │  • Storage & CDN         │
│                          │  │  • Edge Functions        │
└───────────┬──────────────┘  └──────────────────────────┘
            │
            │ (Optional)
            │
            ▼
┌──────────────────────────┐
│  PYTHON API              │
│  (Hugging face)        │
│  ──────────────────────  │
│                          │
│  • FastAPI Server        │
│  • RAG Service           │
│  • FAISS Vector DB       │
│  • LangChain AI          │
│                          │
└───────────┬──────────────┘
            │
            ▼
┌──────────────────────────┐
│   GOOGLE GEMINI AI       │
│  ──────────────────────  │
│                          │
│  • Text Generation       │
│  • Analysis & Insights   │
│  • Embeddings            │
│  • Chatbot Responses     │
│                          │
└──────────────────────────┘
```

### Application Flow Architecture

#### 1. **User Authentication Flow**
```
New User Registration:
──────────────────────
User → Signup Page → Supabase Auth → Email Verification
                                   → Create User Profile (Trigger)
                                   → Redirect to Dashboard

Existing User Login:
───────────────────
User → Login Page → Supabase Auth → Verify Credentials
                                   → Generate JWT Token
                                   → Set Session Cookie
                                   → Redirect to Dashboard

Protected Route Access:
──────────────────────
User → Protected Route → Check Authentication → 
                       (Authenticated) → Allow Access
                       (Not Authenticated) → Redirect to Login
```

#### 2. **Mental Health Test Flow**
```
Test Taking Process:
───────────────────
1. User clicks test (e.g., Anxiety GAD-7)
2. ProtectedRoute component checks authentication
3. If authenticated → Render test component
4. Load questions from configuration
5. User answers questions (reactive form)
6. Validate all questions answered
7. Submit → POST to /api/anxiety-test

API Processing:
──────────────
8. Receive responses in API route
9. Calculate total score
10. Determine severity level
11. Call Gemini AI for analysis
    - Pass: test type, score, severity, responses
    - Receive: personalized analysis & recommendations
12. Save to Supabase test_results table
    - user_id, test_type, score, analysis, timestamp
13. Return result ID

Result Display:
──────────────
14. Redirect to /results-new/[id]
15. Fetch result from database
16. Display: score, severity, AI analysis, resources
17. Option to download PDF
18. Option to view history
```

#### 3. **AI Companion Chat Flow** (Optional RAG)
```
User → Type message → Next.js API (/api/companion)
                    → Proxy to Python API (/query_rag)
                    → Python FastAPI receives query
                    → Generate embedding with Gemini
                    → Search FAISS vector database
                    → Retrieve top-k relevant documents
                    → Construct context + query
                    → Send to Gemini AI for synthesis
                    → Generate contextual response
                    → Return to user interface
                    → Display with streaming (optional)
```

#### 4. **Wellness Analyzer Flow**
```
User → Wellness Analyzer Page
    → Fill comprehensive form:
       - Personal info (age, gender, height, weight)
       - Lifestyle (sleep, exercise, diet)
       - Mental health (stress, mood)
       - Goals and preferences
    → Submit → POST to /api/wellness-analyzer
    → API calculates metrics:
       - BMI & health category
       - Sleep score
       - Exercise level
       - Diet quality
    → Call Gemini AI for analysis:
       - Pass all user data
       - Request comprehensive report
       - Get personalized recommendations
    → Generate structured response:
       - Executive summary
       - Health metrics
       - Diet recommendations
       - Exercise plan
       - Sleep optimization
       - Mental wellness strategies
       - Action plan
    → Display results
    → Option to download PDF
```

### Data Flow Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT SIDE (Browser)                 │
│  • React Components                                      │
│  • Form Validation                                       │
│  • State Management                                      │
│  • Local Storage (session only)                          │
└────────────┬────────────────────────────────────────────┘
             │
             │ HTTPS (TLS 1.3)
             │
             ▼
┌─────────────────────────────────────────────────────────┐
│                  NEXT.JS API ROUTES                      │
│  • /api/anxiety-test     → Score & analyze anxiety      │
│  • /api/depression-test  → Score & analyze depression   │
│  • /api/bipolar-test     → Score & analyze bipolar      │
│  • /api/ptsd-test        → Score & analyze PTSD         │
│  • /api/ocd-test         → Score & analyze OCD          │
│  • /api/adhd-test        → Score & analyze ADHD         │
│  • /api/analyze          → Generic AI analysis          │
│  • /api/wellness-analyzer→ Comprehensive health analysis│
│  • /api/companion        → AI chatbot proxy             │
└────────────┬────────────────────────────────────────────┘
             │
             │ (Optional)
             ▼
┌─────────────────────────────────────────────────────────┐
│                  PYTHON FASTAPI SERVER                   │
│  • /query_rag    → RAG-powered responses                │
│  • /health       → Health check                         │
│  • FAISS vector search                                  │
│  • LangChain orchestration                              │
└────────────┬────────────────────────────────────────────┘
             │
             │ HTTP/S
             ▼
┌─────────────────────────────────────────────────────────┐
│                 GOOGLE GEMINI AI API                     │
│  • Text Generation & Analysis                           │
│  • Embeddings for semantic search                       │
│  • Context-aware responses                              │
└─────────────────────────────────────────────────────────┘
             │
             │ (Bidirectional)
             ▼
┌─────────────────────────────────────────────────────────┐
│                  SUPABASE DATABASE                       │
│  • user_profiles  → User information                    │
│  • test_results   → All assessment results              │
│  • documents      → RAG knowledge base (optional)       │
│  • Row Level Security                                   │
│  • Real-time subscriptions                              │
└─────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Design

### Database Schema Overview

The application uses **Supabase** (PostgreSQL) with the following main tables:

#### **1. user_profiles Table**
```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
  phone_number TEXT,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Purpose**: Extended user profile information beyond Supabase's built-in auth.users table

**Row Level Security**: Users can only read/update their own profiles

#### **2. test_results Table**
```sql
CREATE TABLE test_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  test_type TEXT NOT NULL,
  test_name TEXT NOT NULL,
  score INTEGER NOT NULL,
  total_possible INTEGER NOT NULL,
  percentage DECIMAL(5,2),
  severity TEXT,
  responses JSONB,  -- All question answers
  analysis TEXT,    -- AI-generated analysis
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Purpose**: Stores all mental health test results with scores, responses, and AI analysis

**Row Level Security**: Users can only read their own test results

#### **3. documents Table** (Optional - for RAG)
```sql
CREATE TABLE documents (
  doc_id TEXT PRIMARY KEY,
  text TEXT,
  disorder TEXT,
  concept TEXT,
  metadata JSONB
);
```

**Purpose**: Knowledge base for RAG chatbot with mental health information and resources

### Database Relationships

```
┌─────────────────────────────────────────────────────────┐
│                    auth.users (Supabase)                 │
│  • Built-in authentication table                        │
│  • Email, password hash, metadata                       │
└─────────────────────┬───────────────────────────────────┘
                      │ 1:1
                      ▼
┌─────────────────────────────────────────────────────────┐
│                 user_profiles                           │
│  • Extended user information                            │
│  • Personal details, emergency contacts                 │
└─────────────────────┬───────────────────────────────────┘
                      │ 1:Many
                      ▼
┌─────────────────────────────────────────────────────────┐
│                 test_results                            │
│  • All mental health assessment results                 │
│  • Scores, responses, AI analysis                       │
└─────────────────────────────────────────────────────────┘
                      │ Optional
                      ▼
┌─────────────────────────────────────────────────────────┐
│                   documents                             │
│  • Knowledge base for RAG chatbot                       │
│  • Mental health resources and information              │
└─────────────────────────────────────────────────────────┘
```

### Database Indexes

```sql
-- Performance optimization indexes
CREATE INDEX idx_test_results_user_id ON test_results(user_id);
CREATE INDEX idx_test_results_created_at ON test_results(created_at DESC);
CREATE INDEX idx_test_results_test_type ON test_results(test_type);
```

### Row Level Security (RLS) Policies

#### **user_profiles Policies**
```sql
-- Users can view own profile
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

-- Users can update own profile
CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);

-- Users can insert own profile
CREATE POLICY "Users can insert own profile" ON user_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
```

#### **test_results Policies**
```sql
-- Users can view own test results
CREATE POLICY "Users can view own test results" ON test_results
  FOR SELECT USING (auth.uid() = user_id);

-- Users can insert own test results
CREATE POLICY "Users can insert own test results" ON test_results
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### Database Triggers

#### **Auto-create User Profile**
```sql
-- Function to create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users INSERT
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

#### **Auto-update Timestamps**
```sql
-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger on user_profiles UPDATE
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

---

## 🚀 Installation & Setup

### Prerequisites

Before starting, ensure you have:

#### **Required Software**
- **Node.js 18+** - JavaScript runtime
- **npm** - Package manager (comes with Node.js)
- **Git** - Version control system
- **Text Editor/IDE** - VS Code recommended

#### **Required Accounts & Services**
- **Supabase Account** - Database and authentication
- **Google Cloud Account** - For Gemini AI API
- **Vercel Account** - For deployment (optional for local development)
- **Railway/Render Account** - For Python API deployment (optional)

#### **API Keys Needed**
1. **Supabase Project URL & API Keys**
2. **Google Gemini API Key**
3. **Optional**: Hugging face API tokens for Python deployment

### Step-by-Step Installation

#### **1. Clone the Repository**
```bash
# Navigate to desired directory
cd c:/Users/Desktop/swasthya/

# Clone the repository
git clone https://github.com/yourusername/swasthyaparivaaran.git
cd swasthya-parivaaran

# Verify files are present
ls -la
```

#### **2. Install Dependencies**
```bash
# Install Node.js dependencies
npm install

# Verify installation
npm list --depth=0
```

#### **3. Set Up Environment Variables**

Create `.env.local` in project root:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key-here
```

**Get your keys:**
- **Supabase**: https://supabase.com/dashboard → Settings → API
- **Gemini AI**: https://aistudio.google.com/app/apikey

#### **4. Set Up Supabase Database**

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Navigate to **SQL Editor**
3. Copy the contents of `SUPABASE_SCHEMA.sql`
4. Paste and run the SQL script

**Verify tables created:**
- `user_profiles` table
- `test_results` table
- Row Level Security enabled
- Indexes and triggers created

#### **5. Test Local Installation**

```bash
# Start development server
npm run dev

# Open browser to http://localhost:3000
# Should see homepage without errors
```

**Expected Results:**
- ✅ Homepage loads successfully
- ✅ No console errors
- ✅ Can navigate between pages
- ✅ Supabase connection working
- ✅ Gemini AI API accessible

---

## 🔑 Environment Configuration

### Environment Variables Overview

The application uses environment variables for secure configuration:

#### **Next.js Environment Variables** (`.env.local`)
```bash
# Supabase Database Connection
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key-here

# Optional: Python API URL (if deployed)
NEXT_PUBLIC_RAG_API_URL=https://your-python-api-url.vercel.app
```

#### **Python API Environment Variables** (`rag_api/.env`)
```bash
# Supabase Database (Service Role Key)
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-service-role-key-here

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key-here

# FAISS Vector Database
FAISS_INDEX_DIR=faiss_index
EMBEDDING_TYPE=GoogleGenerativeAIEmbeddings
EMBEDDING_MODEL=models/embedding-001

# Server Configuration
FASTAPI_PORT=8000
ALLOWED_ORIGINS=http://localhost:3000,https://your-domain.vercel.app
```

### Getting API Keys

#### **Supabase Keys**
1. **Go to**: https://supabase.com/dashboard
2. **Select Project** (or create new)
3. **Settings → API**
4. **Copy**:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: For Next.js (client-side)
   - **service_role key**: For Python API (server-side only)

#### **Google Gemini API Key**
1. **Go to**: https://aistudio.google.com/app/apikey
2. **Click**: "Create API key" or "Get API key"
3. **Select/Create** Google Cloud project
4. **Copy** the generated key (starts with `AIzaSy...`)

### Environment Variable Security

#### **Security Best Practices**
- **Never commit** `.env.local` to Git (already in `.gitignore`)
- **Use different keys** for development vs production
- **Rotate keys regularly** for enhanced security
- **Limit key permissions** to minimum required
- **Monitor API usage** for unusual activity

#### **Variable Prefixes**
- `NEXT_PUBLIC_*` - Available in browser (client-side)
- No prefix - Server-side only (API routes)
- Keep sensitive keys server-side only

#### **Local vs Production**
- **Local**: Use `.env.local` for development
- **Production**: Set in Vercel dashboard or deployment platform
- **Python API**: Use `.env` file in `rag_api/` directory

---

## 💻 Running the Application

### Local Development Setup

#### **Prerequisites Met**
- ✅ Node.js 18+ installed
- ✅ Dependencies installed (`npm install`)
- ✅ Environment variables configured
- ✅ Supabase database set up
- ✅ API keys obtained

#### **Start Development Server**

**Terminal 1 - Next.js Frontend:**
```bash
# Navigate to project root
cd c:/Users/Desktop/swasthya/pro

# Start Next.js development server
npm run dev

# Server starts on http://localhost:3000
# Hot reload enabled for file changes
```

**Terminal 2 - Python API (Optional):**
```bash
# Navigate to rag_api directory
cd rag_api

# Install Python dependencies
pip install -r requirements.txt

# Start FastAPI server
python start.py

# API starts on http://localhost:8000
```

### Application Features in Development

#### **Available Pages & Routes**
- **`/`** - Homepage with hero section and quick access
- **`/auth/login`** - User login page
- **`/auth/signup`** - User registration page
- **`/tests-new`** - Overview of all mental health tests
- **`/tests-new/anxiety`** - GAD-7 Anxiety assessment
- **`/tests-new/depression`** - PHQ-9 Depression assessment
- **`/tests-new/bipolar`** - Bipolar disorder screening
- **`/tests-new/ptsd`** - PCL-5 PTSD assessment
- **`/tests-new/ocd`** - Y-BOCS OCD assessment
- **`/tests-new/adhd`** - ASRS ADHD screening
- **`/account`** - User profile and test history
- **`/results-new/[id]`** - Individual test results
- **`/companion`** - AI chatbot interface
- **`/wellness-analyzer`** - Comprehensive wellness form
- **`/wellness-results/[id]`** - Wellness report results

#### **Development Features**
- **Hot reload** - Changes reflect immediately
- **Error overlay** - Helpful error messages
- **Source maps** - Easy debugging
- **TypeScript checking** - Code quality
- **ESLint** - Code linting
- **TailwindCSS** - Utility-first styling

### Testing Local Development

#### **1. Authentication Testing**
```bash
# Test signup flow
1. Go to http://localhost:3000/auth/signup
2. Create new account
3. Check email for verification (if enabled)
4. Login with new credentials
5. Verify redirect to dashboard

# Test login flow
1. Go to http://localhost:3000/auth/login
2. Login with existing account
3. Verify session persistence
4. Test logout functionality
```

#### **2. Mental Health Test Testing**
```bash
# Test anxiety assessment
1. Login to account
2. Go to http://localhost:3000/tests-new/anxiety
3. Answer all questions
4. Submit test
5. Verify results page loads
6. Check database for saved result
7. Test PDF download

# Test other assessments similarly:
- /tests-new/depression
- /tests-new/bipolar
- /tests-new/ptsd
- /tests-new/ocd
- /tests-new/adhd
```

#### **3. API Testing**
```bash
# Test API endpoints
curl -X POST http://localhost:3000/api/anxiety-test \
  -H "Content-Type: application/json" \
  -d '{"responses": [1,2,3,4,5,6,7]}'

# Should return:
# {
#   "score": 14,
#   "severity": "Moderate",
#   "analysis": "AI-generated analysis...",
#   "resultId": "uuid"
# }
```

#### **4. Database Testing**
```bash
# Check Supabase dashboard
1. Go to https://supabase.com/dashboard
2. Navigate to Table Editor
3. Verify user_profiles table has your test user
4. Verify test_results table has test submissions
5. Check Row Level Security is working
```

### Common Development Issues

#### **Build Errors**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clean build
npm run build
```

#### **Environment Variable Issues**
- Ensure `.env.local` exists in project root
- Check variable names match exactly
- Restart dev server after adding variables
- Verify API keys are valid

#### **Database Connection Issues**
- Check Supabase URL format (no trailing slash)
- Verify anon key is correct (not service role)
- Ensure database schema is set up
- Check Row Level Security policies

#### **Authentication Issues**
- Verify Supabase auth settings
- Check redirect URLs in Supabase dashboard
- Clear browser cache and cookies
- Check console for error messages

---

## 🚀 Deployment Guide

### Deployment Options

The application can be deployed in two configurations:

#### **Option 1: Next.js Only (Recommended)**
- **Includes**: All mental health tests, authentication, profiles, AI analysis
- **Excludes**: AI companion chatbot (RAG feature)
- **Deployment Time**: ~10 minutes
- **Cost**: Free tier available

#### **Option 2: Full Stack (Next.js + Python API)**
- **Includes**: Everything + AI companion chatbot
- **Deployment Time**: ~20 minutes
- **Cost**: Small additional cost for Python API

### Deployment Platforms

#### **Vercel (Next.js App)**
- **Free tier**: 100GB bandwidth/month
- **Global CDN**: Fast worldwide access
- **Auto-scaling**: Handles traffic spikes
- **Preview deployments**: Every Git push
- **Custom domains**: Easy SSL setup

#### **Hugging face (Python API)**
- **Auto-scaling**: Handles varying loads
- **Database integration**: PostgreSQL support
- **Monitoring**: Logs and metrics

### Quick Deployment (Next.js Only)

#### **Step 1: Prepare for Deployment**
```bash
# Ensure everything works locally
npm run build
npm run start

# Test build passes without errors
```

#### **Step 2: Deploy to Vercel**
```bash
# Install Vercel CLI (if not installed)
npm install -g vercel

# Deploy from project root
cd c:/Users/Balaji/Desktop/swasthya/pro
vercel

# Follow prompts:
# ✓ Link to existing project? (N for new)
# ✓ What's your project's name? (swasthya-parivaaran)
# ✓ In which directory is your code? (./)
# ✓ Build settings detected automatically
```

#### **Step 3: Configure Environment Variables**
1. **Go to Vercel Dashboard**: https://vercel.com/dashboard
2. **Select your project**
3. **Settings → Environment Variables**
4. **Add variables**:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   GEMINI_API_KEY = AIzaSy...
   ```
5. **Select all 3 environments** for each variable
6. **Redeploy** the project

#### **Step 4: Set Up Supabase**
1. **Run database schema** in Supabase SQL Editor
2. **Update redirect URLs** in Supabase Auth settings
3. **Test deployment** at your Vercel URL

#### **Step 5: Verify Deployment**
- ✅ Homepage loads at `https://your-project.vercel.app`
- ✅ Sign up creates user account
- ✅ Login works and persists
- ✅ Profile page displays data
- ✅ Mental health tests load
- ✅ Test results save to database
- ✅ AI analysis appears
- ✅ No console errors

### Full Stack Deployment (with Python API)

#### **Step 1: Deploy Next.js (as above)**
- Complete Next.js deployment first
- Note your Vercel domain URL

#### **Step 2: Deploy Python API to Railway**
1. **Go to**: https://railway.app
2. **New Project → Deploy from GitHub**
3. **Set root directory**: `rag_api`
4. **Add environment variables**:
   ```bash
   SUPABASE_URL = https://your-project.supabase.co
   SUPABASE_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (service_role)
   GEMINI_API_KEY = AIzaSy...
   FAISS_INDEX_DIR = faiss_index
   EMBEDDING_TYPE = GoogleGenerativeAIEmbeddings
   EMBEDDING_MODEL = models/embedding-001
   ALLOWED_ORIGINS = https://your-project.vercel.app
   FASTAPI_PORT = 8000
   ```
5. **Deploy** and note the Railway URL

#### **Step 3: Connect APIs**
1. **Update Vercel environment**:
   ```bash
   NEXT_PUBLIC_RAG_API_URL = https://your-railway-app.up.railway.app
   ```
2. **Redeploy** Next.js app

#### **Step 4: Test Full Integration**
- ✅ AI companion chatbot works
- ✅ RAG responses are context-aware
- ✅ FAISS vector search functioning
- ✅ Cross-origin requests working

### Production Checklist

#### **Pre-Deployment**
- [ ] All tests pass locally
- [ ] Build succeeds without errors
- [ ] Environment variables configured
- [ ] Database schema deployed
- [ ] API keys are production keys
- [ ] Supabase redirect URLs updated

#### **Post-Deployment**
- [ ] Application loads without errors
- [ ] Authentication flow works
- [ ] All mental health tests functional
- [ ] AI analysis generates properly
- [ ] Database saves results correctly
- [ ] PDF generation works
- [ ] Mobile responsiveness verified
- [ ] SSL certificate active

#### **Security Checklist**
- [ ] HTTPS enabled on all domains
- [ ] Environment variables secured
- [ ] Row Level Security enabled
- [ ] API keys not exposed in client
- [ ] CORS properly configured
- [ ] Authentication required for protected routes

---

## 🔌 API Documentation

### Next.js API Routes

#### **Mental Health Test APIs**
All test APIs follow the same pattern:

**POST** `/api/{test-type}-test`

**Request Body:**
```json
{
  "responses": [1, 2, 3, 4, 5, ...],  // Array of question responses
  "userId": "uuid"                    // Optional: for saving results
}
```

**Response:**
```json
{
  "score": 14,                        // Total calculated score
  "totalPossible": 21,               // Maximum possible score
  "percentage": 66.67,               // Percentage score
  "severity": "Moderate",             // Severity level
  "analysis": "AI-generated analysis...", // Gemini AI analysis
  "resultId": "uuid",                // Database record ID
  "recommendations": ["rec1", "rec2"] // Personalized recommendations
}
```

#### **Specific Test Endpoints**

| Test Type | Endpoint | Questions | Scoring |
|-----------|----------|-----------|---------|
| **Anxiety** | `/api/anxiety-test` | 7 | GAD-7 (0-21) |
| **Depression** | `/api/depression-test` | 9 | PHQ-9 (0-27) |
| **Bipolar** | `/api/bipolar-test` | 12 | MDQ (0-13) |
| **PTSD** | `/api/ptsd-test` | 20 | PCL-5 (0-80) |
| **OCD** | `/api/ocd-test` | 10 | Y-BOCS (0-40) |
| **ADHD** | `/api/adhd-test` | 18 | ASRS (0-72) |

#### **Wellness Analyzer API**

**POST** `/api/wellness-analyzer`

**Request Body:**
```json
{
  "age": 30,
  "gender": "male",
  "height": 175,                    // cm
  "weight": 70,                     // kg
  "sleepHours": 7,
  "exerciseFrequency": "3-4 times/week",
  "dietType": "balanced",
  "stressLevel": "moderate",
  "currentGoals": ["weight_loss", "better_sleep"]
}
```

**Response:**
```json
{
  "bmi": 22.86,
  "bmiCategory": "Normal",
  "sleepScore": 8.5,
  "exerciseLevel": "Moderate",
  "dietQuality": "Good",
  "overallHealthScore": 7.8,
  "analysis": "Comprehensive AI analysis...",
  "recommendations": {
    "diet": ["Increase protein intake..."],
    "exercise": ["Add strength training..."],
    "sleep": ["Maintain consistent schedule..."],
    "mental": ["Practice mindfulness..."]
  },
  "actionPlan": ["Week 1: Focus on...", "Week 2: Add..."]
}
```

#### **Generic Analysis API**

**POST** `/api/analyze`

**Request Body:**
```json
{
  "testType": "anxiety",
  "score": 14,
  "responses": [1, 2, 3, 4, 5, 6, 7],
  "context": "Additional context for analysis"
}
```

**Response:**
```json
{
  "analysis": "Detailed AI analysis...",
  "severity": "Moderate",
  "recommendations": ["Seek professional help...", "Try relaxation techniques..."],
  "resources": ["Link1", "Link2"]
}
```

#### **AI Companion API**

**POST** `/api/companion`

**Request Body:**
```json
{
  "message": "I'm feeling anxious about work",
  "conversationId": "optional-uuid",
  "context": "Previous conversation context"
}
```

**Response:**
```json
{
  "response": "AI-generated response...",
  "conversationId": "uuid",
  "sources": ["Relevant mental health resources"],
  "confidence": 0.85
}
```

### Python FastAPI Routes (Optional)

#### **RAG Query Endpoint**

**POST** `/query_rag`

**Request Body:**
```json
{
  "query": "How can I manage anxiety?",
  "top_k": 5,
  "temperature": 0.7
}
```

**Response:**
```json
{
  "response": "Context-aware response based on knowledge base...",
  "sources": ["Document1", "Document2"],
  "confidence": 0.92,
  "processing_time": 1.2
}
```

#### **Health Check**

**GET** `/health`

**Response:**
```json
{
  "status": "healthy",
  "faiss_index_loaded": true,
  "gemini_api_available": true,
  "database_connected": true
}
```

### API Error Handling

All APIs return standardized error responses:

```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": "Additional error information"
}
```

**Common Error Codes:**
- `INVALID_REQUEST` - Malformed request data
- `UNAUTHORIZED` - Authentication required
- `RATE_LIMITED` - Too many requests
- `AI_SERVICE_ERROR` - Gemini AI unavailable
- `DATABASE_ERROR` - Supabase connection issues
- `VALIDATION_ERROR` - Invalid input data

---

## 🧠 Mental Health Assessments

### Assessment Implementation Details

Each mental health test follows a standardized implementation pattern:

#### **Test Configuration Structure**
```javascript
// Example: anxiety-test.js
export const anxietyConfig = {
  testType: 'anxiety',
  testName: 'Generalized Anxiety Disorder (GAD-7)',
  questions: [
    {
      id: 1,
      question: "Feeling nervous, anxious, or on edge",
      type: "frequency", // never, several_days, more_than_half, nearly_every_day
      options: [
        { value: 0, label: "Not at all" },
        { value: 1, label: "Several days" },
        { value: 2, label: "More than half the days" },
        { value: 3, label: "Nearly every day" }
      ]
    }
    // ... more questions
  ],
  scoring: {
    ranges: [
      { min: 0, max: 4, severity: "Minimal" },
      { min: 5, max: 9, severity: "Mild" },
      { min: 10, max: 14, severity: "Moderate" },
      { min: 15, max: 21, severity: "Severe" }
    ]
  }
};
```

#### **Scoring Algorithm**
Each test implements evidence-based scoring:

**Anxiety (GAD-7):**
- Total possible: 21 points
- Severity levels: Minimal (0-4), Mild (5-9), Moderate (10-14), Severe (15-21)
- Based on frequency of symptoms over past 2 weeks

**Depression (PHQ-9):**
- Total possible: 27 points
- Severity levels: Minimal (0-4), Mild (5-9), Moderate (10-14), Moderately Severe (15-19), Severe (20-27)
- Based on frequency of symptoms over past 2 weeks

**Bipolar (MDQ):**
- 13 questions total (12 symptom + 1 severity)
- Positive screen: 7+ symptoms + co-occurrence + moderate/severe impact
- Helps identify bipolar spectrum disorders

**PTSD (PCL-5):**
- 20 questions covering DSM-5 criteria
- Total possible: 80 points
- Provisional PTSD if 33+ points and impairment in functioning

**OCD (Y-BOCS):**
- 10 questions assessing obsessions and compulsions
- Time spent, interference, distress, resistance, control
- Total possible: 40 points, 16+ indicates clinical OCD

**ADHD (ASRS):**
- 18 questions covering inattention and hyperactivity
- Part A: 9 questions for screening
- 4+ positive responses suggest ADHD evaluation needed

#### **AI Analysis Integration**

Each test result triggers Gemini AI analysis:

**Analysis Request:**
```javascript
const analysisPrompt = `
  Test: ${testType}
  Score: ${score}/${totalPossible}
  Severity: ${severity}
  User Responses: ${JSON.stringify(responses)}

  Provide:
  1. Detailed interpretation of results
  2. Personalized recommendations
  3. When to seek professional help
  4. Coping strategies
  5. Relevant resources
`;
```

**AI Response Processing:**
- Parse structured response
- Extract key insights
- Generate personalized recommendations
- Include crisis resources if needed
- Format for user-friendly display

#### **Result Storage**

All results saved to `test_results` table:

```javascript
const resultData = {
  user_id: user.id,
  test_type: 'anxiety',
  test_name: 'Generalized Anxiety Disorder (GAD-7)',
  score: calculatedScore,
  total_possible: maxScore,
  percentage: (score / maxScore) * 100,
  severity: severityLevel,
  responses: userResponses,
  analysis: aiAnalysis,
  created_at: new Date().toISOString()
};
```

#### **Progress Tracking**

Users can track improvement over time:

- **Historical comparison**: See score trends
- **Severity changes**: Monitor improvement/worsening
- **Time-based analysis**: Identify patterns
- **Export functionality**: PDF reports for healthcare providers

---

## 🔒 Security & Privacy

### Security Architecture

#### **Authentication Security**
- **Supabase Auth**: Industry-standard JWT implementation
- **Email verification**: Optional but recommended
- **Password policies**: Minimum complexity requirements
- **Session management**: Secure token refresh
- **Rate limiting**: Protection against brute force attacks

#### **Data Protection**
- **Row Level Security**: Database-level access control
- **Data encryption**: AES-256 at rest, TLS 1.3 in transit
- **API security**: Environment-based secret management
- **CORS protection**: Controlled cross-origin access
- **Input validation**: Sanitization and XSS protection

#### **Privacy Compliance**
- **GDPR compliance**: Right to data deletion and export
- **No data sharing**: User data never sold or shared
- **Minimal collection**: Only essential data collected
- **Transparent policies**: Clear privacy documentation
- **User control**: Full data ownership and control

### Security Features Implementation

#### **Protected Routes**
```javascript
// src/app/components/ProtectedRoute.jsx
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      setAuthenticated(true);
    } else {
      router.push('/auth/login');
    }
    setLoading(false);
  };

  if (loading) return <div>Loading...</div>;
  return authenticated ? children : null;
}
```

#### **Row Level Security Policies**
```sql
-- Users can only access their own test results
CREATE POLICY "Users can view own test results" ON test_results
  FOR SELECT USING (auth.uid() = user_id);

-- Users can only insert their own test results
CREATE POLICY "Users can insert own test results" ON test_results
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

#### **Environment Variable Security**
```bash
# .env.local (gitignored)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (public key only)
GEMINI_API_KEY=AIzaSy... (server-side only)

# Never expose service role keys to client
# Always use NEXT_PUBLIC_ prefix for client variables
```

### Privacy Features

#### **Data Minimization**
- Only collect essential information
- No tracking of user behavior
- No third-party analytics by default
- Optional anonymous usage statistics

#### **User Data Control**
- **Data export**: Download all personal data
- **Data deletion**: Complete account removal
- **Profile editing**: Update information anytime
- **Result deletion**: Remove individual test results
- **Account deactivation**: Temporary suspension option

#### **Transparency**
- **Privacy policy**: Clear explanation of data usage
- **Terms of service**: User agreement documentation
- **Data processing**: How information is handled
- **Third-party disclosure**: No data sharing with third parties

---

## 🧪 Testing

### Testing Strategy

#### **Unit Testing**
```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Run tests
npm run test

# Watch mode for development
npm run test:watch
```

#### **Integration Testing**
- Test complete user flows
- API endpoint testing
- Database operation verification
- Authentication flow testing

#### **End-to-End Testing**
```bash
# Using Playwright or Cypress
npm install --save-dev @playwright/test
npx playwright install

# Run e2e tests
npm run test:e2e
```




## 📄 License & Disclaimer

### License

This project is licensed under the **MIT License**:

```
MIT License

Copyright (c) 2024 Swasthyaparivaaran

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Medical Disclaimer

**⚠️ Important Medical Disclaimer**

This application is **NOT a substitute for professional medical advice, diagnosis, or treatment**. The information provided is for **educational and informational purposes only**.

#### **What This Platform Is:**
- An educational tool for mental health awareness
- A preliminary screening aid
- A progress tracking system
- A resource for mental health information

#### **What This Platform Is NOT:**
- A medical diagnosis tool
- A replacement for professional healthcare
- A crisis intervention service
- Medical advice or treatment

#### **When to Seek Professional Help:**
- If you're experiencing thoughts of self-harm or suicide
- If you're having a mental health crisis
- If symptoms significantly impact daily life
- If you're unsure about your mental health status
- Before making significant life decisions based on results

#### **Crisis Resources**
If you are experiencing a mental health crisis, please contact:

**United States:**
- National Suicide Prevention Lifeline: **988** or **1-800-273-8255**
- Crisis Text Line: Text **HOME** to **741741**
- Emergency Services: **911**

**International:**
- Find local crisis resources at: https://www.befrienders.org
- Or search for "crisis hotline [your country]"

#### **Professional Consultation**
Always consult with qualified healthcare professionals for:
- Mental health diagnosis
- Treatment planning
- Medication management
- Therapy recommendations
- Crisis intervention

The developers and maintainers of this platform are not responsible for any decisions or actions taken based on the information provided by this application.

---

### Technologies & Services
- **[Next.js](https://nextjs.org)** - React framework
- **[Supabase](https://supabase.com)** - Backend-as-a-Service
- **[Google Gemini AI](https://ai.google.dev)** - AI analysis
- **[Vercel](https://vercel.com)** - Deployment platform
- **[Railway](https://railway.app)** - Python API hosting
- **[TailwindCSS](https://tailwindcss.com)** - Styling framework
- **[FAISS](https://github.com/facebookresearch/faiss)** - Vector search
- **[LangChain](https://langchain.com)** - AI orchestration

### Mental Health Organizations
- **National Alliance on Mental Illness (NAMI)**
- **Mental Health America**
- **World Health Organization (WHO)**
- **American Psychological Association (APA)**

### Clinical Assessment Tools
- **GAD-7**: Generalized Anxiety Disorder assessment
- **PHQ-9**: Patient Health Questionnaire for depression
- **MDQ**: Mood Disorder Questionnaire for bipolar
- **PCL-5**: PTSD Checklist for DSM-5
- **Y-BOCS**: Yale-Brown Obsessive Compulsive Scale
- **ASRS**: Adult ADHD Self-Report Scale

### Open Source Community
Thank you to all the open source contributors whose work makes projects like this possible.

---


### External Resources

#### **Mental Health Information**
- **NAMI**: https://www.nami.org
- **Mental Health America**: https://www.mhanational.org
- **WHO Mental Health**: https://www.who.int/health-topics/mental-disorders
- **APA Psychology**: https://www.apa.org/topics/mental-health

#### **Technical Documentation**
- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Vercel Docs**: https://vercel.com/docs
- **Google AI Docs**: https://ai.google.dev/docs
- **FastAPI Docs**: https://fastapi.tiangolo.com

#### **Deployment Platforms**
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Supabase Dashboard**: https://supabase.com/dashboard
- **Railway Dashboard**: https://railway.app/dashboard
- **Google Cloud Console**: https://console.cloud.google.com

### Getting Help

#### **Community Support**
- **GitHub Issues**: https://github.com/yourusername/swasthyaparivaaran/issues
- **GitHub Discussions**: https://github.com/yourusername/swasthyaparivaaran/discussions
- **Stack Overflow**: Tag with `swasthyaparivaaran`, `nextjs`, `supabase`

#### **Professional Support**
For technical issues or feature requests, please use the appropriate channels above.

---


**Built with ❤️ for mental health awareness and support**

---

## ✨ Features

### 🩺 **Mental Health Assessments**
- **Anxiety (GAD-7)**: Generalized Anxiety Disorder screening
- **Depression (PHQ-9)**: Patient Health Questionnaire
- **Bipolar Disorder**: Mood disorder screening
- **PTSD (PCL-5)**: Post-Traumatic Stress Disorder checklist
- **OCD (Y-BOCS)**: Obsessive-Compulsive Disorder assessment
- **ADHD**: Attention-Deficit/Hyperactivity Disorder screening

### 🤖 **AI-Powered Analysis**
- Personalized insights using Google Gemini AI
- Severity assessment and recommendations
- Context-aware mental health support
- RAG (Retrieval Augmented Generation) chatbot (optional)

### 👤 **User Management**
- Secure authentication with Supabase
- User profiles with health information
- Test history and progress tracking
- PDF export of results

### 🔒 **Security & Privacy**
- Row Level Security (RLS) in database
- End-to-end encrypted data
- HIPAA-compliant architecture
- Protected routes and API endpoints
---
