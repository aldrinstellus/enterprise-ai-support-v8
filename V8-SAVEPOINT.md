# V8 Savepoint Documentation

**Date Created**: October 6, 2025
**Version**: 8.0.0
**Status**: Testing Sandbox (Cloned from V6)
**Port**: 3006

## Overview

V8 is a complete clone of V6 created for safe testing and experimentation without affecting the stable V6 demo or the production V7 with Zoho integration.

## Version Comparison

| Version | Port | Purpose | Status | GitHub Repo |
|---------|------|---------|--------|-------------|
| **V4** | 3000? | Stable base with multi-persona system | Stable | enterprise-ai-support-v4 |
| **V6** | 3004 | Demo reference with mock data | Protected ✅ | enterprise-ai-support-v6 |
| **V7** | 3005 | Production with real Zoho integration | Active | enterprise-ai-support-v7 |
| **V8** | 3006 | Testing sandbox (clone of V6) | Testing | enterprise-ai-support-v8 |

## What V8 Contains

### Complete V6 Codebase
- ✅ All 3 personas (C-Level, CS Manager, Support Agent)
- ✅ 19 specialized widgets with full functionality
- ✅ Query detection system with conversation pattern matching
- ✅ Mock data for all widgets
- ✅ Multi-persona quick actions
- ✅ Demo scenarios for each persona
- ✅ Full documentation (README, CLAUDE.md, etc.)

### Key Differences from V6

**Package Configuration:**
```json
{
  "name": "enterprise-ai-support-v8",
  "version": "8.0.0",
  "description": "Enterprise AI Support Dashboard V8 - Testing Branch (cloned from V6)"
}
```

**Port Configuration:**
- Dev server: `3006` (was `3004` in V6)
- Production: `3006` (was `3004` in V6)

**Documentation Updates:**
- CLAUDE.md reflects V8 context and port 3006
- All URLs updated to localhost:3006
- Project context explains V8 as testing sandbox

## Access V8

### Demo Pages
- **C-Level Executive**: http://localhost:3006/demo/c-level
- **CS Manager**: http://localhost:3006/demo/cs-manager
- **Support Agent**: http://localhost:3006/demo/support-agent

### Development Commands
```bash
npm run dev              # Start on port 3006
npm run build            # Production build
npm run type-check       # TypeScript validation
npm run lint             # ESLint validation
```

## Testing Scenarios

### C-Level Persona
Quick Actions:
- SLA Performance (92%)
- Churn Risk (5)
- Executive Summary (Q4)
- Board Metrics (Ready)
- High-Value Accounts (18)
- Strategic Initiatives (8)

### CS Manager Persona
Quick Actions:
- Priority Customers (12)
- Agent Performance (This Week)
- Most Slacking Agent (!)
- Top Performing Agent (⭐)
- Workload Balance (View)
- SLA Breach Alerts (3)
- Team Capacity (78%)
- Escalation Queue (7)

### Support Agent Persona
Quick Actions:
- My Open Tickets (18)
- AI-Resolved Today (23)
- Escalated to Me (5)
- Today's Meetings (3)
- Jira Sync Status (✓)
- High-Priority Alerts (7)

## Widget System

V8 includes all 19 widgets:
1. Executive Summary
2. Analytics Dashboard
3. Performance Trends
4. Sentiment Analysis
5. Customer Risk Profile
6. Customer Risk List
7. Ticket Detail
8. Ticket List
9. SLA Performance Chart
10. Agent Performance Comparison
11. Call Prep Notes
12. Response Composer
13. Message Composer
14. Team Workload Dashboard
15. Meeting Scheduler
16. Similar Tickets Analysis
17. Agent Performance Stats
18. Agent Dashboard
19. Knowledge Base Search

## Query Detection System

V8 uses sophisticated pattern matching:
- **C-Level queries**: Via `c-level-conversation.ts` + fallback patterns
- **CS Manager queries**: Via `cs-manager-conversation.ts` + fallback patterns
- **Support Agent queries**: Pattern matching in `query-detection.ts`

## Files Modified from V6

1. **package.json** - Name, version, port updated to V8/8.0.0/3006
2. **CLAUDE.md** - All documentation updated for V8 context
3. **V8-SAVEPOINT.md** - This file (new)

## V6 Protection

V6 remains completely untouched:
- ✅ All personas with original Quick Actions
- ✅ All query patterns and widget detection
- ✅ All demo scenarios intact
- ✅ Running on port 3004
- ✅ Separate codebase in enterprise-ai-support-v6/

## V7 Distinction

V7 is the production branch with real integrations:
- Real Zoho Desk API integration
- Real Zoho CRM integration
- Claude AI tool calling
- Progressive streaming
- Widget data transformation
- Root page only (no /demo/ routes)
- Port 3005

## Purpose of V8

V8 provides a safe testing environment where you can:
- ✅ Test new features without breaking V6 demo
- ✅ Experiment with widget modifications
- ✅ Try different persona configurations
- ✅ Test query detection improvements
- ✅ Prototype new UI changes
- ✅ Validate before merging to V6 or V7

## Savepoint Date

**Created**: October 6, 2025 at 14:15 UTC
**Cloned From**: V6 6.0.0
**Dependencies**: 491 packages, 0 vulnerabilities
**Build Status**: ✅ Ready (825ms build time)

## Next Steps for Testing

1. Verify all 3 personas load correctly
2. Test Quick Actions for each persona
3. Validate widget rendering
4. Check query detection patterns
5. Test conversation management features
6. Verify theme customization per persona

## Rollback Plan

If issues occur in V8:
- V6 remains available on port 3004 (unchanged)
- Can delete V8 and re-clone from V6 at any time
- V7 production continues unaffected on port 3005

## Contact

For questions about V8 setup or testing:
- See CLAUDE.md for full documentation
- Check V6 original at http://localhost:3004
- Compare with V7 production at http://localhost:3005
