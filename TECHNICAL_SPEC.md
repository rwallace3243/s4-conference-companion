# Technical Specification - Synergies4 Conference Companion

## Architecture Overview

### Technology Stack
- **Frontend Framework**: React 18 (via CDN)
- **State Management**: React Hooks (useState, useEffect, useMemo)
- **Styling**: Pure CSS with CSS Variables
- **Data Storage**: localStorage API
- **Build Process**: None required (vanilla deployment)

### File Structure
```
/
├── index.html          # Entry point, React setup
├── app.js             # React components & logic
├── styles.css         # All styling & responsive design
├── conference_data.json # Data reference
├── README.md          # User documentation
└── QUICKSTART.md      # Deployment guide
```

## Component Architecture

### Component Hierarchy
```
App (Root)
├── Header
├── Navigation
│   └── NavTab (x4)
├── MainContent
│   ├── ScheduleView
│   │   ├── SearchFilterBar
│   │   └── SessionCard (multiple)
│   ├── MyAgendaView
│   │   └── SessionCard (filtered)
│   ├── SpeakersView
│   │   └── SpeakerCard (x9)
│   └── InfoView
│       └── InfoCard (x4)
└── Footer
```

### State Management

#### Global State (App Component)
```javascript
- activeTab: string          // Current navigation tab
- searchQuery: string        // Search input value
- selectedFilter: string     // Active session type filter
- myAgenda: string[]        // Array of session times
```

#### Derived State (Computed)
```javascript
- filteredSessions          // Memoized filtered session list
- myAgendaSessions         // Memoized user's agenda items
```

### Data Model

#### Event Object
```typescript
interface Event {
  title: string;
  subtitle: string;
  date: string;
  time: string;
  location: {
    venue: string;
    address: string;
  };
  food: string;
  tickets: string;
  virtual: {
    platform: string;
    capacity: number;
    meetingId: string;
    passcode: string;
    joinUrl: string;
  };
}
```

#### Session Object
```typescript
interface Session {
  time: string;           // "9:00 AM"
  title: string;
  speaker?: string;
  role?: string;
  type: SessionType;      // "keynote" | "session" | "workshop" | etc.
  duration?: number;      // minutes
  description?: string;
}
```

#### Speaker Object
```typescript
interface Speaker {
  name: string;
  role: string;
  company: string;
}
```

## Features Implementation

### 1. Search Functionality
**Algorithm**: Case-insensitive substring matching
**Searchable Fields**: 
- Session title
- Speaker name
- Session description
- Session type

**Implementation**:
```javascript
filtered.filter(session => 
  session.title.toLowerCase().includes(query) ||
  (session.speaker && session.speaker.toLowerCase().includes(query)) ||
  (session.description && session.description.toLowerCase().includes(query)) ||
  session.type.toLowerCase().includes(query)
);
```

### 2. Filter System
**Filter Types**:
- All (default)
- Keynote
- Session
- Workshop
- Panel
- Networking
- Break
- Demo
- Closing

**Behavior**: Single-select, mutually exclusive filters

### 3. Personal Agenda
**Storage**: Browser localStorage
**Key**: "myAgenda"
**Format**: JSON array of time strings

**Persistence**:
```javascript
// Save
localStorage.setItem('myAgenda', JSON.stringify(myAgenda));

// Load
const saved = localStorage.getItem('myAgenda');
const myAgenda = saved ? JSON.parse(saved) : [];
```

### 4. Responsive Design

#### Breakpoints
```css
/* Mobile-first base styles: < 768px */
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
```

#### Grid Layouts
- **Mobile**: Single column
- **Tablet**: 2 columns (400px minimum)
- **Desktop**: 2 columns with max-width container

## Performance Optimizations

### React Optimizations
1. **useMemo** for filtered lists (prevents unnecessary recalculations)
2. **Minimal re-renders** through proper state management
3. **No prop drilling** (flat component structure)

### CSS Optimizations
1. **CSS Variables** for theming (single source of truth)
2. **Mobile-first** approach (progressive enhancement)
3. **Hardware-accelerated** transitions
4. **Minimal repaints** through transform/opacity changes

### Asset Optimization
1. **No external images** (icon font only)
2. **Embedded data** (no API calls)
3. **CDN React** (cached across sites)
4. **Single CSS file** (no additional requests)

## Browser Compatibility

### Minimum Requirements
- **JavaScript**: ES6+ (2015)
- **CSS**: CSS Grid, CSS Variables, Flexbox
- **APIs**: localStorage, JSON

### Tested Browsers
| Browser | Min Version | Status |
|---------|------------|--------|
| Chrome | 90+ | ✅ Full |
| Firefox | 90+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Edge | 90+ | ✅ Full |

### Fallbacks
- No polyfills required for target browsers
- Graceful degradation for localStorage failures
- Print-specific CSS media queries

## Security Considerations

### Client-Side Only
- ✅ No server-side code
- ✅ No authentication required
- ✅ No personal data collected
- ✅ No external API calls

### Data Privacy
- **localStorage only**: Data never leaves device
- **No tracking**: No analytics by default
- **HTTPS recommended**: Secure hosting preferred

### Content Security
- **XSS Prevention**: React auto-escapes content
- **No eval()**: Safe JavaScript execution
- **No inline scripts**: External JS file

## Accessibility (WCAG 2.1 Level AA)

### Implemented Features
1. **Semantic HTML**: Proper heading hierarchy
2. **ARIA labels**: Screen reader support
3. **Keyboard navigation**: Tab, Enter, Escape support
4. **Color contrast**: 4.5:1 minimum ratio
5. **Focus indicators**: Visible focus states
6. **Alt text**: Icon descriptions via ARIA

### Testing Checklist
- [ ] Screen reader (NVDA/JAWS)
- [ ] Keyboard-only navigation
- [ ] Color blindness simulation
- [ ] Mobile accessibility
- [ ] Zoom to 200%

## Deployment Configuration

### Netlify (_redirects file)
```
/*    /index.html   200
```

### Vercel (vercel.json)
```json
{
  "routes": [
    { "src": "/(.*)", "dest": "/" }
  ]
}
```

### Apache (.htaccess)
```apache
RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

### nginx (nginx.conf)
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## Testing Strategy

### Manual Testing
1. **Functionality**: All features work as expected
2. **Responsive**: Test on 3+ screen sizes
3. **Browsers**: Test on Chrome, Firefox, Safari
4. **Performance**: < 3s load on 3G

### User Testing
1. **First-time users**: Can navigate without help
2. **Search**: Finds relevant sessions
3. **Agenda**: Save/remove sessions works
4. **Mobile**: Usable on phone screens

### Edge Cases
1. **Empty search results**: Shows empty state
2. **No agenda items**: Shows helpful message
3. **Long session titles**: Text wraps properly
4. **Many agenda items**: Scroll works smoothly

## Maintenance & Updates

### Updating Conference Data
1. Edit `CONFERENCE_DATA` object in app.js
2. Test locally
3. Commit changes
4. Deploy (auto-deploy if GitHub/Vercel)

### Updating Styles
1. Modify CSS variables in styles.css
2. Test responsive breakpoints
3. Verify color contrast
4. Deploy changes

### Version Control
Recommended: Git with semantic versioning
```
v1.0.0 - Initial release
v1.1.0 - Feature additions
v1.0.1 - Bug fixes
```

## Analytics Integration (Optional)

### Google Analytics 4
```html
<!-- Add to index.html before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Custom Events Tracking
```javascript
// Track agenda additions
gtag('event', 'add_to_agenda', {
  'session_title': session.title,
  'session_time': session.time
});
```

## Future Enhancements (Roadmap)

### Phase 2 (Optional)
- [ ] PWA manifest for home screen install
- [ ] Service worker for full offline support
- [ ] Calendar export (ICS file)
- [ ] Session reminders
- [ ] Social sharing
- [ ] QR code scanning
- [ ] Live updates via WebSocket
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Accessibility settings panel

### Technical Debt
- Consider React build process for larger scale
- Add TypeScript for type safety
- Implement unit testing (Jest + React Testing Library)
- Add E2E testing (Playwright/Cypress)

## Support & Documentation

### Internal Documentation
- Technical spec (this document)
- README.md (user guide)
- QUICKSTART.md (deployment)
- Inline code comments

### External Resources
- React documentation: https://react.dev
- CSS Grid guide: https://css-tricks.com/snippets/css/complete-guide-grid/
- MDN Web Docs: https://developer.mozilla.org

## License & Attribution

**Created for**: Synergies4  
**Conference**: From AI Hype To Real Business Results  
**Date**: April 19, 2026  
**License**: Proprietary

---

**Document Version**: 1.0  
**Last Updated**: April 14, 2026  
**Maintained by**: Synergies4 Technical Team
