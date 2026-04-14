// Synergies4 Conference Companion - React Application

// Conference Data (embedded directly)
const CONFERENCE_DATA = {
  "event": {
    "title": "From AI Hype To Real Business Results",
    "subtitle": "Gain the AI expertise, tools, and real-world strategies to deliver better outcomes, improve performance, and naturally grow your revenue.",
    "date": "Sunday, April 19th, 2026",
    "time": "9am-3pm",
    "location": {
      "venue": "Benedictine University – Goodwin Hall of Business",
      "address": "5700 College Rd. Lisle, IL 60532"
    },
    "food": "Box Lunch w/Vegan Options",
    "tickets": "$45",
    "virtual": {
      "platform": "MS Teams",
      "capacity": 500,
      "meetingId": "258 718 365 958 44",
      "passcode": "wz74b7vz",
      "joinUrl": "https://teams.microsoft.com/meet/25871836595844?p=JXNhHhvtC12BlGqIst"
    }
  },
  "promises": [
    "Increase Team Productivity. Reduce Manual Work.",
    "Combat Agile & AI Fatigue: Gain proven strategies to manage team burnout and personal overwhelm in a high-velocity environment.",
    "Practical AI Application: Skip the 'what-if' theory. Watch live demonstrations of AI-driven backlog refinement, story generation, and productivity workflows.",
    "Your AI Roadmap: Walk away with a tangible, step-by-step framework for adopting AI within your specific organizational structure."
  ],
  "agenda": [
    {
      "time": "9:00 AM",
      "title": "Registration, Light-Breakfast & Networking",
      "type": "networking",
      "duration": 60
    },
    {
      "time": "10:00 AM",
      "title": "Opening Remarks",
      "speaker": "Chris Lutz",
      "role": "Synergies4 CEO",
      "type": "keynote",
      "duration": 10
    },
    {
      "time": "10:10 AM",
      "title": "Agile in the Age of AI",
      "speaker": "Sohaib Khan",
      "role": "Synergies4 CFO",
      "type": "session",
      "duration": 20,
      "description": "In this session, we close the gap between Agile, AI, and governance. We will show how we connect the evolution of Agile, AI‑enabled leadership, and our Adaptive Governance Delivery Framework (AGDF) with our product, S4's ShadowShield, into a single, practical story that helps you move faster while staying in control."
    },
    {
      "time": "10:30 AM",
      "title": "AI: The Governance Gap",
      "speaker": "Rance Johnson",
      "role": "SVP",
      "type": "session",
      "duration": 10,
      "description": "Drawing on graduate research in AI ethics and governance at the University of East London and forty years of enterprise technology leadership, Rance examines the governance gap that most organizations don't see until something goes wrong. This session names the three governance failures he found inside real organizations, offers a practical four-pillar framework for closing the gap."
    },
    {
      "time": "10:40 AM",
      "title": "AI Practical Exposure",
      "speaker": "Dave Davis & Robert Wallace",
      "role": "Synergies4 Sr. Executive Advisor",
      "type": "workshop",
      "duration": 65,
      "description": "In 70 minutes, we'll take you from AI curiosity to practical capability by previewing our two flagship courses: AI-Powered Your Role and AI Manager. You'll see how we design these classes using our proprietary Genie™ AI learning content generator. We'll do a live demo where you build your own GenAI Personal Operating Profile (POP)."
    },
    {
      "time": "11:45 AM",
      "title": "Box Lunch & Networking",
      "type": "break",
      "duration": 30
    },
    {
      "time": "12:15 PM",
      "title": "The Leadership Imperative",
      "speaker": "Robert (Bob) Bates",
      "role": "Author, IT Visionary",
      "type": "session",
      "duration": 30
    },
    {
      "time": "12:45 PM",
      "title": "AI as a Strategy — Winning in a Fast-Moving Market",
      "speaker": "Flor Hernandez",
      "role": "CEO, The Hernandez Marketing Company",
      "type": "session",
      "duration": 15,
      "description": "In a market that is constantly evolving, understanding AI is no longer optional—it is foundational. By applying AI to real work, individuals and businesses gain speed, clarity, and efficiency, positioning themselves ahead of the market."
    },
    {
      "time": "1:00 PM",
      "title": "AI Panel Discussion",
      "type": "panel",
      "duration": 45
    },
    {
      "time": "1:45 PM",
      "title": "AI Acceleration vs. Human Capacity",
      "speaker": "Raymond Cheong",
      "role": "Synergies4 COO",
      "type": "session",
      "duration": 25,
      "description": "Strategies to stay effective and drive delivery without burnout."
    },
    {
      "time": "2:10 PM",
      "title": "Human Edge - Leadership in an AI-Driven World",
      "speaker": "Dr. Barbara Schiller",
      "role": "S4 Advisor",
      "type": "session",
      "duration": 15
    },
    {
      "time": "2:25 PM",
      "title": "AI Demystified - Build an AI Demo & Audience",
      "speaker": "Robert Wallace",
      "type": "demo",
      "duration": 5
    },
    {
      "time": "2:30 PM",
      "title": "AI Demo, Closing Note & Evening Connection",
      "type": "closing",
      "duration": 30
    }
  ],
  "speakers": [
    {"name": "Chris Lutz", "role": "CEO", "company": "Synergies4"},
    {"name": "Sohaib Khan", "role": "CFO", "company": "Synergies4"},
    {"name": "Rance Johnson", "role": "SVP", "company": "Synergies4"},
    {"name": "Dave Davis", "role": "Sr. Executive Advisor", "company": "Synergies4"},
    {"name": "Robert Wallace", "role": "Sr. Executive Advisor", "company": "Synergies4"},
    {"name": "Robert (Bob) Bates", "role": "Author, IT Visionary", "company": "Independent"},
    {"name": "Flor Hernandez", "role": "CEO", "company": "The Hernandez Marketing Company"},
    {"name": "Raymond Cheong", "role": "COO", "company": "Synergies4"},
    {"name": "Dr. Barbara Schiller", "role": "Advisor", "company": "Synergies4"}
  ],
  "whySynergies4": [
    "Most conferences talk about AI and Agile.",
    "We focus on what actually works when you go back to your organization on Monday.",
    "With decades of combined experience in Agile transformation and AI adoption, Synergies4 has worked with leaders, teams, and enterprises across industries to turn ideas into real outcomes.",
    "Our sessions are built around practical application—not theory—so you leave with clarity, not just inspiration."
  ]
};

// Main App Component
function App() {
  const [activeTab, setActiveTab] = React.useState('schedule');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedFilter, setSelectedFilter] = React.useState('all');
  const [myAgenda, setMyAgenda] = React.useState(() => {
    const saved = localStorage.getItem('myAgenda');
    return saved ? JSON.parse(saved) : [];
  });

  // Save agenda to localStorage whenever it changes
  React.useEffect(() => {
    localStorage.setItem('myAgenda', JSON.stringify(myAgenda));
  }, [myAgenda]);

  const toggleAgendaItem = (sessionTime) => {
    setMyAgenda(prev => {
      if (prev.includes(sessionTime)) {
        return prev.filter(time => time !== sessionTime);
      } else {
        return [...prev, sessionTime];
      }
    });
  };

  const isInMyAgenda = (sessionTime) => {
    return myAgenda.includes(sessionTime);
  };

  // Filter sessions based on search and filter
  const filteredSessions = React.useMemo(() => {
    let filtered = CONFERENCE_DATA.agenda;

    // Apply type filter
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(session => session.type === selectedFilter);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(session => 
        session.title.toLowerCase().includes(query) ||
        (session.speaker && session.speaker.toLowerCase().includes(query)) ||
        (session.description && session.description.toLowerCase().includes(query)) ||
        session.type.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [searchQuery, selectedFilter]);

  const myAgendaSessions = React.useMemo(() => {
    return CONFERENCE_DATA.agenda.filter(session => 
      myAgenda.includes(session.time)
    );
  }, [myAgenda]);

  const sessionTypes = ['all', 'keynote', 'session', 'workshop', 'panel', 'networking', 'break', 'demo', 'closing'];

  return (
    <div className="app-container">
      <Header />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} myAgendaCount={myAgenda.length} />

      <main className="main-content">
        {activeTab === 'schedule' && (
          <ScheduleView 
            sessions={filteredSessions}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            sessionTypes={sessionTypes}
            toggleAgendaItem={toggleAgendaItem}
            isInMyAgenda={isInMyAgenda}
          />
        )}

        {activeTab === 'my-agenda' && (
          <MyAgendaView 
            sessions={myAgendaSessions}
            toggleAgendaItem={toggleAgendaItem}
          />
        )}

        {activeTab === 'speakers' && <SpeakersView />}
        {activeTab === 'info' && <InfoView />}
      </main>

      <Footer />
    </div>
  );
}

// Header Component
function Header() {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="header-title">{CONFERENCE_DATA.event.title}</h1>
        <p className="header-subtitle">{CONFERENCE_DATA.event.subtitle}</p>
        <div className="header-info">
          <div className="header-info-item">
            <i className="fas fa-calendar-alt"></i>
            <span>{CONFERENCE_DATA.event.date}</span>
          </div>
          <div className="header-info-item">
            <i className="fas fa-clock"></i>
            <span>{CONFERENCE_DATA.event.time}</span>
          </div>
          <div className="header-info-item">
            <i className="fas fa-map-marker-alt"></i>
            <span>{CONFERENCE_DATA.event.location.venue}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

// Navigation Component
function Navigation({ activeTab, setActiveTab, myAgendaCount }) {
  const tabs = [
    { id: 'schedule', label: 'Schedule', icon: 'fas fa-calendar-days' },
    { id: 'my-agenda', label: `My Agenda ${myAgendaCount > 0 ? `(${myAgendaCount})` : ''}`, icon: 'fas fa-star' },
    { id: 'speakers', label: 'Speakers', icon: 'fas fa-users' },
    { id: 'info', label: 'Info', icon: 'fas fa-info-circle' }
  ];

  return (
    <nav className="nav-tabs">
      <div className="nav-tabs-container">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <i className={tab.icon}></i>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

// Schedule View Component
function ScheduleView({ sessions, searchQuery, setSearchQuery, selectedFilter, setSelectedFilter, sessionTypes, toggleAgendaItem, isInMyAgenda }) {
  return (
    <>
      <SearchFilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
        sessionTypes={sessionTypes}
      />

      {sessions.length > 0 ? (
        <div className="sessions-grid">
          {sessions.map((session, index) => (
            <SessionCard 
              key={index} 
              session={session} 
              toggleAgendaItem={toggleAgendaItem}
              isInMyAgenda={isInMyAgenda}
            />
          ))}
        </div>
      ) : (
        <EmptyState 
          icon="fas fa-search"
          title="No Sessions Found"
          text="Try adjusting your search or filter to find what you're looking for."
        />
      )}
    </>
  );
}

// My Agenda View Component
function MyAgendaView({ sessions, toggleAgendaItem }) {
  if (sessions.length === 0) {
    return (
      <EmptyState 
        icon="fas fa-star"
        title="Your Agenda is Empty"
        text="Start adding sessions from the Schedule tab to build your personalized conference agenda."
      />
    );
  }

  return (
    <>
      <div style={{ marginBottom: '1.5rem', background: 'white', padding: '1rem', borderRadius: '0.75rem', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem', color: '#111827' }}>
          <i className="fas fa-star" style={{ color: '#2563eb', marginRight: '0.5rem' }}></i>
          Your Personalized Agenda
        </h2>
        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
          You have {sessions.length} session{sessions.length !== 1 ? 's' : ''} in your agenda
        </p>
      </div>

      <div className="sessions-grid">
        {sessions.map((session, index) => (
          <SessionCard 
            key={index} 
            session={session} 
            toggleAgendaItem={toggleAgendaItem}
            isInMyAgenda={() => true}
          />
        ))}
      </div>
    </>
  );
}

// Speakers View Component
function SpeakersView() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem', background: 'white', padding: '1rem', borderRadius: '0.75rem', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem', color: '#111827' }}>
          <i className="fas fa-users" style={{ color: '#2563eb', marginRight: '0.5rem' }}></i>
          Meet Our Speakers
        </h2>
        <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
          Industry leaders and AI experts sharing practical insights
        </p>
      </div>

      <div className="speakers-grid">
        {CONFERENCE_DATA.speakers.map((speaker, index) => (
          <SpeakerCard key={index} speaker={speaker} />
        ))}
      </div>
    </>
  );
}

// Info View Component
function InfoView() {
  return (
    <div className="info-grid">
      <InfoCard 
        icon="fas fa-map-marker-alt"
        title="Location & Time"
        type="location"
      />
      <InfoCard 
        icon="fas fa-video"
        title="Virtual Attendance"
        type="virtual"
      />
      <InfoCard 
        icon="fas fa-bullseye"
        title="Event Promises"
        type="promises"
      />
      <InfoCard 
        icon="fas fa-lightbulb"
        title="Why Synergies4?"
        type="why"
      />
    </div>
  );
}

// Search & Filter Bar Component
function SearchFilterBar({ searchQuery, setSearchQuery, selectedFilter, setSelectedFilter, sessionTypes }) {
  return (
    <div className="search-filter-bar">
      <div className="search-input-wrapper">
        <i className="fas fa-search search-icon"></i>
        <input
          type="text"
          className="search-input"
          placeholder="Search sessions, speakers, topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="filter-chips">
        {sessionTypes.map(type => (
          <button
            key={type}
            className={`filter-chip ${selectedFilter === type ? 'active' : ''}`}
            onClick={() => setSelectedFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1).replace('-', ' ')}
          </button>
        ))}
      </div>
    </div>
  );
}

// Session Card Component
function SessionCard({ session, toggleAgendaItem, isInMyAgenda }) {
  const inAgenda = isInMyAgenda(session.time);

  return (
    <article className="session-card">
      <div className={`session-card-header ${session.type}`}>
        <div className="session-time-badge">
          <i className="fas fa-clock"></i>
          {session.time}
        </div>
        <div className="session-info">
          <h3 className="session-title">{session.title}</h3>
          <div className="session-meta">
            {session.speaker && (
              <div className="session-speaker">
                <i className="fas fa-user"></i>
                <span><strong>{session.speaker}</strong> • {session.role}</span>
              </div>
            )}
            <span className={`session-type-badge ${session.type}`}>
              {getTypeIcon(session.type)}
              {session.type}
            </span>
          </div>
        </div>
      </div>

      {session.description && (
        <div className="session-description">
          {session.description}
        </div>
      )}

      <div className="session-actions">
        <button 
          className={inAgenda ? "btn btn-primary" : "btn btn-secondary"}
          onClick={() => toggleAgendaItem(session.time)}
        >
          <i className={inAgenda ? "fas fa-star" : "far fa-star"}></i>
          {inAgenda ? 'In My Agenda' : 'Add to Agenda'}
        </button>
        {session.duration && (
          <button className="btn btn-secondary">
            <i className="fas fa-hourglass-half"></i>
            {session.duration} min
          </button>
        )}
      </div>
    </article>
  );
}

// Speaker Card Component
function SpeakerCard({ speaker }) {
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <article className="speaker-card">
      <div className="speaker-avatar">
        {getInitials(speaker.name)}
      </div>
      <h3 className="speaker-name">{speaker.name}</h3>
      <p className="speaker-role">{speaker.role}</p>
      <p className="speaker-company">{speaker.company}</p>
    </article>
  );
}

// Info Card Component
function InfoCard({ icon, title, type }) {
  const renderContent = () => {
    switch(type) {
      case 'location':
        return (
          <div className="info-card-content">
            <ul className="info-list">
              <li className="info-list-item">
                <i className="fas fa-building"></i>
                <span><strong>Venue:</strong> {CONFERENCE_DATA.event.location.venue}</span>
              </li>
              <li className="info-list-item">
                <i className="fas fa-map-pin"></i>
                <span><strong>Address:</strong> {CONFERENCE_DATA.event.location.address}</span>
              </li>
              <li className="info-list-item">
                <i className="fas fa-calendar"></i>
                <span><strong>Date:</strong> {CONFERENCE_DATA.event.date}</span>
              </li>
              <li className="info-list-item">
                <i className="fas fa-clock"></i>
                <span><strong>Time:</strong> {CONFERENCE_DATA.event.time}</span>
              </li>
              <li className="info-list-item">
                <i className="fas fa-utensils"></i>
                <span><strong>Food:</strong> {CONFERENCE_DATA.event.food}</span>
              </li>
              <li className="info-list-item">
                <i className="fas fa-ticket"></i>
                <span><strong>Tickets:</strong> {CONFERENCE_DATA.event.tickets}</span>
              </li>
            </ul>
          </div>
        );

      case 'virtual':
        return (
          <div className="info-card-content">
            <p style={{ marginBottom: '1rem', color: '#4b5563' }}>
              Join virtually via Microsoft Teams with up to 500 other attendees
            </p>
            <div className="virtual-info">
              <div className="virtual-info-row">
                <span className="virtual-info-label">Platform:</span>
                <span className="virtual-info-value">{CONFERENCE_DATA.event.virtual.platform}</span>
              </div>
              <div className="virtual-info-row">
                <span className="virtual-info-label">Meeting ID:</span>
                <span className="virtual-info-value">{CONFERENCE_DATA.event.virtual.meetingId}</span>
              </div>
              <div className="virtual-info-row">
                <span className="virtual-info-label">Passcode:</span>
                <span className="virtual-info-value">{CONFERENCE_DATA.event.virtual.passcode}</span>
              </div>
              <div className="virtual-info-row">
                <span className="virtual-info-label">Capacity:</span>
                <span className="virtual-info-value">{CONFERENCE_DATA.event.virtual.capacity} attendees</span>
              </div>
            </div>
            <a 
              href={CONFERENCE_DATA.event.virtual.joinUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <button className="btn btn-primary join-virtual-btn">
                <i className="fas fa-video"></i>
                Join Virtual Event
              </button>
            </a>
          </div>
        );

      case 'promises':
        return (
          <div className="info-card-content">
            <ul className="info-list">
              {CONFERENCE_DATA.promises.map((promise, index) => (
                <li key={index} className="info-list-item">
                  <i className="fas fa-check-circle"></i>
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      case 'why':
        return (
          <div className="info-card-content">
            <ul className="info-list">
              {CONFERENCE_DATA.whySynergies4.map((reason, index) => (
                <li key={index} className="info-list-item">
                  <i className="fas fa-star"></i>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="info-card">
      <div className="info-card-header">
        <div className="info-card-icon">
          <i className={icon}></i>
        </div>
        <h3 className="info-card-title">{title}</h3>
      </div>
      {renderContent()}
    </div>
  );
}

// Empty State Component
function EmptyState({ icon, title, text }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <i className={icon}></i>
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-text">{text}</p>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-logo">Synergies4</div>
        <p className="footer-text">
          Turning AI hype into real business results.<br/>
          © 2026 Synergies4. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Helper Functions
function getTypeIcon(type) {
  const icons = {
    keynote: '🎯',
    session: '💼',
    workshop: '🔧',
    panel: '👥',
    networking: '🤝',
    break: '☕',
    demo: '🚀',
    closing: '🎉'
  };
  return icons[type] || '📋';
}

// Render App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
