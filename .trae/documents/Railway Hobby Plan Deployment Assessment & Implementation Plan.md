# Railway Hobby Plan Deployment Assessment

## Executive Summary

**Feasibility**: ✅ **YES** - Deployable on Hobby plan with architectural modifications

**Cost Estimate**: $5-15/month base + usage overage (most likely $8-12/month total)

**Key Challenge**: Local Ollama LLM must be replaced with cloud-based solution

---

## Railway Hobby Plan Limits (Reference)

| Resource | Hobby Plan Limit | Project Needs |
|----------|-----------------|---------------|
| Base Fee | $5/month | ✅ Covered |
| Included Usage | $5/month | ⚠️ Likely exceeded |
| RAM per Service | Up to 8 GB | ✅ Sufficient |
| Volume Storage | Up to 5 GB | ⚠️ Tight fit |
| vCPU per Service | Up to 8 | ✅ Sufficient |
| Log History | 7 days | ⚠️ Short for debugging |
| Replicas | Up to 6 | ✅ Adequate |

---

## Current Architecture Analysis

### Services Required:
1. **Backend (FastAPI)** - Python with complex business logic
2. **Frontend (React + Vite)** - Static assets with PWA
3. **Database (PostgreSQL + pgvector)** - 45 tables, vector embeddings
4. **Redis** - Caching layer (implemented but optional for MVP)
5. **LLM Service** - Currently Ollama (local), needs cloud alternative

### Database Characteristics:
- 45 tables with complex relationships
- pgvector extension for 768-dimensional embeddings
- JSONB columns for flexible data storage
- Estimated initial size: 100-500 MB with seed data

### Application Complexity:
- 135+ tests across unit/integration suites
- Complex services: program generation, greedy optimization, scoring metrics
- Performance monitoring, audit logging, rate limiting middleware

---

## Critical Challenges & Solutions

### Challenge 1: Ollama Local LLM
**Problem**: Ollama runs locally and cannot be hosted on Railway
**Solution**: Use cloud LLM provider
- Replace Ollama with OpenAI/Anthropic API
- Update `app/llm/` provider implementation
- Set `OPENAI_API_KEY` environment variable
- Already configured in settings (gpt-4o-mini model)

### Challenge 2: Resource Budget ($5 included usage)
**Problem**: 5 services may exceed $5 monthly usage credits
**Solution**: Optimize resource allocation
- Use minimum viable RAM: 512MB-1GB per service
- Disable Redis for initial deployment (optional optimization)
- Set CPU limits to prevent runaway costs
- Monitor usage for first week

### Challenge 3: Database Storage (5 GB limit)
**Problem**: pgvector embeddings + 45 tables + logs may exceed 5 GB
**Solution**: Aggressive optimization
- Disable audit logging in production (add feature flag)
- Limit log retention via Railway's 7-day policy
- Archive old data if needed
- Monitor storage closely

### Challenge 4: Frontend/Backend Communication
**Problem**: Development proxy won't work in production
**Solution**: 
- Deploy frontend as static site (no proxy needed)
- Update API base URLs in frontend/src/api/*.ts
- Use Railway private networking for internal comms

---

## Implementation Plan

### Phase 1: Codebase Preparation (2-3 hours)

#### 1.1 LLM Provider Migration
- [ ] Update `app/config/settings.py`: Remove Ollama config, keep OpenAI
- [ ] Ensure `app/llm/openai_provider.py` is primary provider
- [ ] Test LLM calls with OpenAI API key
- [ ] Update environment variable documentation

#### 1.2 Environment Configuration
- [ ] Create `.railway` environment template
- [ ] Set `DATABASE_URL` variable placeholder
- [ ] Set `REDIS_URL` variable placeholder (optional)
- [ ] Set `OPENAI_API_KEY` variable placeholder
- [ ] Set `SECRET_KEY` variable placeholder (generate new)
- [ ] Disable debug mode: `DEBUG=false`

#### 1.3 Frontend API Configuration
- [ ] Update `frontend/src/api/client.ts`: Remove localhost proxy
- [ ] Add environment variable for API base URL
- [ ] Update all API files to use `import.meta.env.VITE_API_URL`
- [ ] Remove proxy config from `vite.config.ts`

#### 1.4 Optional Optimizations for Hobby
- [ ] Disable audit logging: `APP_FEATURE_ENABLE_AUDIT_LOGGING=false`
- [ ] Disable performance monitoring: `enable_performance_monitoring=false`
- [ ] Set lower memory targets in settings

### Phase 2: Railway Project Setup (1-2 hours)

#### 2.1 Create Railway Account & Project
- [ ] Sign up for Railway (use trial credits first)
- [ ] Create new project: "alloy-workout-coach"

#### 2.2 Deploy Database (PostgreSQL + pgvector)
- [ ] Use template: "Deploy Postgres with pgVector Engine"
- [ ] Configure:
  - Volume: 2-3 GB (start small)
  - RAM: 512 MB
  - Region: US West (Hobby plan limitation)
- [ ] Note `DATABASE_URL` from service variables
- [ ] Run migrations: Connect via Railway console, run `alembic upgrade head`

#### 2.3 Deploy Redis (Optional - can defer)
- [ ] Use template: "Deploy Redis"
- [ ] Configure: 256 MB RAM
- [ ] Note `REDIS_URL` from service variables

#### 2.4 Deploy Backend (FastAPI)
- [ ] Connect GitHub repository
- [ ] Select root directory
- [ ] Configure:
  - Runtime: Python 3.11+
  - Build Command: `pip install -r requirements.txt`
  - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
  - RAM: 512 MB - 1 GB
  - Environment Variables: Add all from Phase 1.2
- [ ] Add dependency: Connect to database service
- [ ] Enable public domain

#### 2.5 Deploy Frontend (Vite + React)
- [ ] Connect same repository
- [ ] Select `frontend/` directory
- [ ] Configure:
  - Runtime: Node.js
  - Build Command: `npm install && npm run build`
  - Start Command: Use Railway's static hosting (Caddy)
  - RAM: 256 MB
  - Environment Variables: `VITE_API_URL=<backend-domain>`
- [ ] Enable public domain

### Phase 3: Data Migration & Testing (2-3 hours)

#### 3.1 Database Seeding
- [ ] Prepare seed data scripts for Railway environment
- [ ] Run `alembic upgrade head` via Railway console
- [ ] Run seed scripts for movements, activities, circuits
- [ ] Generate embeddings using OpenAI API

#### 3.2 Health Checks
- [ ] Verify `/health` endpoint accessible
- [ ] Verify `/health/llm` returns healthy
- [ ] Verify database connectivity
- [ ] Test Redis connection (if deployed)

#### 3.3 End-to-End Testing
- [ ] Test user registration/login
- [ ] Test program creation flow
- [ ] Test movement search (vector similarity)
- [ ] Test session generation
- [ ] Verify frontend-backend communication

### Phase 4: Cost Monitoring & Optimization (Ongoing)

#### 4.1 First Week Monitoring
- [ ] Check Railway dashboard daily
- [ ] Monitor RAM/CPU usage per service
- [ ] Track storage growth
- [ ] Review estimated monthly cost

#### 4.2 Optimization Iterations
- [ ] If over $15/month: Disable Redis temporarily
- [ ] If storage > 4 GB: Implement log rotation
- [ ] If CPU high: Optimize slow queries
- [ ] Set up usage alerts in Railway

---

## Expected Monthly Cost Breakdown

| Service | Estimated RAM | Est. Monthly Cost |
|---------|---------------|-------------------|
| Database (PostgreSQL + pgvector) | 512 MB | $2-4 |
| Backend (FastAPI) | 512 MB - 1 GB | $2-4 |
| Frontend (Static) | 256 MB | $1-2 |
| Redis (Optional) | 256 MB | $1-2 |
| **Total** | **~1.5-2 GB** | **$8-15** |

**Note**: First month includes $5 trial credits. Subsequent months will be $5 base + usage.

---

## Critical Success Factors

### Must-Haves:
1. ✅ Replace Ollama with cloud LLM (OpenAI/Anthropic)
2. ✅ Use Railway's pgvector template for database
3. ✅ Configure proper environment variables
4. ✅ Update frontend API URLs for production
5. ✅ Monitor usage closely in first week

### Nice-to-Haves:
- Redis caching layer (can defer)
- Audit logging (disable for cost)
- Performance monitoring (disable for cost)
- Custom domains (extra cost)

### Deal-Breakers:
- ❌ Keeping local Ollama implementation
- ❌ Exceeding 5 GB storage without optimization
- ❌ Not monitoring usage (cost surprises)
- ❌ Forgetting to run database migrations

---

## Alternatives Considered

### Pro Plan ($20/month + $20 usage)
**Pros**: More resources, global regions, priority support, 30-day logs
**Verdict**: Overkill for MVP/prototype, upgrade if scaling needed

### Self-Hosted VPS ($5-10/month)
**Pros**: Full control, predictable flat pricing
**Cons**: Manual DevOps, SSL, backups, monitoring
**Verdict**: More work than Railway, less developer-friendly

### Render.com
**Pros**: Has free tier for small apps
**Cons**: Less integrated experience, no pgvector template
**Verdict**: Viable alternative but Railway has better DX

---

## Next Steps

1. **Immediate**: Replace Ollama with OpenAI API in codebase
2. **Short-term**: Prepare environment variable documentation
3. **Medium-term**: Deploy to Railway trial (free $5 credits)
4. **Long-term**: Monitor and optimize based on actual usage

---

**Recommendation**: Proceed with Hobby plan deployment after completing Phase 1 (LLM migration and environment prep). This gives a production-ready environment with manageable costs for an MVP or prototype.