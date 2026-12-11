class SearchSessionManager {
  static sessions = [];

  static startSession(userQuery, browserContext) {
    const sessionId = `sess_${Date.now()}`;
    const session = {
      sessionId,
      userQuery,
      browserContext,
      startTime: new Date(),
      status: 'active'
    };
    this.sessions.push(session);
    return sessionId;
  }

  static stopSession(sessionId) {
    const session = this.sessions.find(s => s.sessionId === sessionId);
    if (session) {
      session.status = 'stopped';
      session.endTime = new Date();
    }
  }

  static getSession(sessionId) {
    return this.sessions.find(s => s.sessionId === sessionId);
  }

  static getAllSessions() {
    return this.sessions;
  }
}

export default SearchSessionManager;