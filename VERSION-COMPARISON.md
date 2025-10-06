# Version Comparison - Enterprise AI Support

**Last Updated**: October 6, 2025

This document provides a comprehensive comparison of all Enterprise AI Support versions to help you understand the differences and choose the right version for your needs.

## Quick Reference Table

| Feature | V4 | V6 | V7 | V8 |
|---------|----|----|----|----|
| **Port** | 3000? | 3004 | 3005 | 3006 |
| **Status** | Stable | Protected | Production | Testing |
| **Purpose** | Base version | Demo reference | Real integrations | Testing sandbox |
| **Personas** | 3 | 3 | 1 (root only) | 3 |
| **Routes** | /demo/* | /demo/* | / (root) | /demo/* |
| **Data Source** | Mock | Mock | Real Zoho API | Mock |
| **Claude AI** | Optional | Optional | Required | Optional |
| **Zoho Integration** | ❌ | ❌ | ✅ Real API | ❌ |
| **GitHub Repo** | enterprise-ai-support-v4 | enterprise-ai-support-v6 | enterprise-ai-support-v7 | enterprise-ai-support-v8 |

## Detailed Version Breakdown

### V4 - Stable Base (Port 3000?)
**Repository**: https://github.com/aldrinstellus/enterprise-ai-support-v4

**Description**: The stable foundation with multi-persona system and widget rendering.

**Key Features**:
- ✅ Multi-persona system (C-Level, CS Manager, Support Agent)
- ✅ Widget rendering system
- ✅ Demo routes: `/demo/c-level`, `/demo/cs-manager`, `/demo/support-agent`
- ✅ Mock data for all widgets
- ✅ Conversation management
- ✅ LocalStorage persistence

**Use Case**: Reference implementation of the base multi-persona system.

**Access**:
- C-Level: http://localhost:3000/demo/c-level (if running)
- CS Manager: http://localhost:3000/demo/cs-manager (if running)
- Support Agent: http://localhost:3000/demo/support-agent (if running)

---

### V6 - Demo Reference (Port 3004) 🔒
**Repository**: https://github.com/aldrinstellus/enterprise-ai-support-v6

**Description**: **PROTECTED** demo version with enhanced conversation patterns. This version should NOT be modified.

**Key Features**:
- ✅ All V4 features
- ✅ Enhanced conversation pattern matching via `c-level-conversation.ts` and `cs-manager-conversation.ts`
- ✅ 19 specialized widgets
- ✅ Comprehensive demo scenarios for each persona
- ✅ Full documentation suite
- ✅ Testing checklist and cleanup summaries

**Quick Actions**:

**C-Level**:
- SLA Performance (92%)
- Churn Risk (5)
- Executive Summary (Q4)
- Board Metrics (Ready)
- High-Value Accounts (18)
- Strategic Initiatives (8)

**CS Manager**:
- Priority Customers (12)
- Agent Performance (This Week)
- Most Slacking Agent (!)
- Top Performing Agent (⭐)
- Workload Balance (View)
- SLA Breach Alerts (3)
- Team Capacity (78%)
- Escalation Queue (7)

**Support Agent**:
- My Open Tickets (18)
- AI-Resolved Today (23)
- Escalated to Me (5)
- Today's Meetings (3)
- Jira Sync Status (✓)
- High-Priority Alerts (7)

**Use Case**: Stable demo for showcasing the interface. Always keep this version intact as reference.

**Access**:
- C-Level: http://localhost:3004/demo/c-level ✅ RUNNING
- CS Manager: http://localhost:3004/demo/cs-manager ✅ RUNNING
- Support Agent: http://localhost:3004/demo/support-agent ✅ RUNNING

---

### V7 - Production (Port 3005) 🚀
**Repository**: https://github.com/aldrinstellus/enterprise-ai-support-v7

**Description**: Production-ready version with **real Zoho API integration** and Claude AI tool calling.

**Key Features**:
- ✅ **Real Zoho Desk API** - Fetch actual tickets, contacts, organizations
- ✅ **Real Zoho CRM API** - Search leads, contacts, accounts
- ✅ **Claude AI Tool Calling** - Multiple tools for CRM, Desk, Slack, Calendar
- ✅ **Progressive Streaming** - Smooth typewriter effect (50 chars/20ms)
- ✅ **Widget Data Transformation** - Convert Zoho API responses to widget format
- ✅ **Root Page Only** - No `/demo/` routes, single root interface
- ✅ New tools: `get_ticket_detail`, `create_ticket`

**Architecture Differences**:
- **Single persona mode** - Root page uses C-Level UI theme
- **Bypass logic** - Skips client-side widget detection for real data queries
- **WIDGET_DATA marker** - Appends transformed data to streaming responses
- **Tool execution tracking** - Monitors when Zoho tools are used

**Available Tools**:
1. `list_zoho_tickets` - List all tickets with optional filters
2. `get_ticket_detail` - Get single ticket by ID
3. `create_ticket` - Create new support ticket
4. `search_zoho_crm` - Search CRM for leads/contacts/accounts
5. `search_zoho_crm_contacts` - Search CRM contacts
6. `check_zoho_desk_status` - Check customer support status
7. `send_slack_message` - Send Slack notifications
8. `schedule_google_calendar_event` - Schedule meetings

**UI Differences from V6**:
- Purple theme (C-Level) instead of green (Support Agent)
- Quick Actions match C-Level instead of agent-specific
- Button text: "Quick Launch ⌘K" instead of "Send"

**Use Case**: Production deployment with real customer data and API integrations.

**Access**:
- Root: http://localhost:3005 ✅ RUNNING

**Example Queries**:
- "list all tickets"
- "show me ticket #105"
- "create a ticket for email server issue"
- "find all webinar attendees and check if they have support tickets"

---

### V8 - Testing Sandbox (Port 3006) 🧪
**Repository**: https://github.com/aldrinstellus/enterprise-ai-support-v8

**Description**: Complete clone of V6 for safe testing and experimentation.

**Key Features**:
- ✅ **Exact copy of V6** codebase
- ✅ All 3 personas with original configurations
- ✅ All 19 widgets with full functionality
- ✅ Complete query detection system
- ✅ Mock data for all widgets
- ✅ Separate GitHub repository
- ✅ Independent port (3006)

**Differences from V6**:
- **Port**: 3006 instead of 3004
- **Package name**: `enterprise-ai-support-v8`
- **Version**: 8.0.0
- **Documentation**: Updated to reflect V8 context

**Files Modified from V6**:
1. `package.json` - Name, version, port
2. `CLAUDE.md` - Version references, URLs, context
3. `V8-SAVEPOINT.md` - New savepoint documentation
4. `VERSION-COMPARISON.md` - This file (new)

**Use Case**: Safe environment for testing new features, widgets, or configurations without affecting V6 or V7.

**Access**:
- C-Level: http://localhost:3006/demo/c-level ✅ RUNNING
- CS Manager: http://localhost:3006/demo/cs-manager ✅ RUNNING
- Support Agent: http://localhost:3006/demo/support-agent ✅ RUNNING

**Testing Workflow**:
1. Make changes in V8
2. Test thoroughly on port 3006
3. If successful, merge to V6 or V7
4. If failed, reset V8 from V6

---

## Key Architectural Differences

### Routing Structure

**V4, V6, V8** (Multi-persona demo routes):
```
/demo/c-level       → C-Level Executive interface
/demo/cs-manager    → CS Manager interface
/demo/support-agent → Support Agent interface
```

**V7** (Single root interface):
```
/                   → Root page with C-Level theme + Zoho integration
```

### Data Sources

**V4, V6, V8**:
- All data from mock files in `/src/data/demo-widget-data.ts`
- Instant rendering with client-side detection

**V7**:
- Real data from Zoho Desk API (`/api/zoho/tickets`)
- Real data from Zoho CRM API (`/api/zoho/crm`)
- Progressive streaming via Claude AI API
- Server-side transformation to widget format

### Widget Rendering

**V4, V6, V8**:
```typescript
// Client-side pattern matching
const widgetMatch = detectWidgetQuery(messageText, personaId);
if (widgetMatch) {
  // Render widget immediately with mock data
  setMessages([...messages, {
    widgetType: widgetMatch.widgetType,
    widgetData: widgetMatch.widgetData
  }]);
}
```

**V7**:
```typescript
// Bypass for real data queries
const shouldUseRealData =
  query.includes('list') && query.includes('ticket');

if (shouldUseRealData) {
  // Call Claude API → execute tools → transform → render
  const response = await fetch('/api/chat', {
    body: JSON.stringify({ message })
  });
  // Parse WIDGET_DATA marker from streaming response
  if (accumulatedText.includes('WIDGET_DATA:')) {
    const widgetPayload = JSON.parse(jsonPart);
    setMessages([...messages, {
      widgetType: widgetPayload.widgetType,
      widgetData: widgetPayload.widgetData
    }]);
  }
}
```

### API Integration

**V4, V6, V8**:
- Optional Claude AI for chat responses
- No external API dependencies
- Works completely offline with mock data

**V7**:
- Required Claude AI API (`ANTHROPIC_API_KEY`)
- Required Zoho OAuth credentials
- Required Zoho API endpoints configured
- Internet connectivity required

---

## Environment Variables

### V4, V6, V8 (Optional)
```bash
# All optional - app works with mock data
ANTHROPIC_API_KEY=sk-ant-api03-...
DATABASE_URL=postgresql://...
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

### V7 (Required)
```bash
# Required for production
ANTHROPIC_API_KEY=sk-ant-api03-...              # Claude AI
ZOHO_CLIENT_ID=your_client_id                    # Zoho OAuth
ZOHO_CLIENT_SECRET=your_client_secret            # Zoho OAuth
ZOHO_REFRESH_TOKEN=your_refresh_token            # Zoho OAuth
ZOHO_DESK_ORG_ID=your_org_id                     # Zoho Desk

# Optional
DATABASE_URL=postgresql://...
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

---

## When to Use Each Version

### Use V4 When:
- You need the original stable base
- You want to understand the foundation
- You're starting fresh development

### Use V6 When:
- You need a **stable demo** for presentations
- You want to showcase the multi-persona interface
- You need a **reference implementation**
- Testing conversation patterns

### Use V7 When:
- You need **real customer data**
- You're deploying to production
- You need **actual Zoho integration**
- You want to demonstrate live API calls

### Use V8 When:
- You want to **experiment safely**
- You're testing new features before V6/V7
- You need to **try different configurations**
- You want a **disposable sandbox**

---

## Migration Path

### From V8 → V6
If you made successful changes in V8 and want to merge to V6:
```bash
# 1. Copy modified files from V8 to V6
cp /path/to/v8/modified-file.ts /path/to/v6/

# 2. Update port references back to 3004
# 3. Test in V6
# 4. Commit to V6 repository
```

### From V6 → V8
To reset V8 from V6 (if V8 experiments failed):
```bash
# 1. Delete V8 directory
rm -rf /path/to/enterprise-ai-support-v8

# 2. Re-clone from V6
cp -R /path/to/enterprise-ai-support-v6 /path/to/enterprise-ai-support-v8

# 3. Update package.json and CLAUDE.md
# 4. Reinstall dependencies
cd /path/to/enterprise-ai-support-v8
npm install
```

### From V8 → V7
If you want to add V8 features to production:
```bash
# 1. Test thoroughly in V8 first
# 2. Manually port changes to V7
# 3. Ensure compatibility with real data
# 4. Test with actual Zoho API
# 5. Deploy to production
```

---

## GitHub Repositories

All versions are independently tracked in separate GitHub repositories:

- **V4**: https://github.com/aldrinstellus/enterprise-ai-support-v4
- **V6**: https://github.com/aldrinstellus/enterprise-ai-support-v6
- **V7**: https://github.com/aldrinstellus/enterprise-ai-support-v7
- **V8**: https://github.com/aldrinstellus/enterprise-ai-support-v8 ✨ NEW

Each repository has its own commit history, branches, and deployment configuration.

---

## Summary

| Version | Best For | Protected? | Live Data? | Port |
|---------|----------|-----------|------------|------|
| **V4** | Foundation reference | No | No | 3000? |
| **V6** | Demo presentations | ✅ Yes | No | 3004 |
| **V7** | Production deployment | No | ✅ Yes | 3005 |
| **V8** | Safe testing | No | No | 3006 |

**Remember**: V6 is **protected** and should remain unchanged. Use V8 for all testing and experimentation!
