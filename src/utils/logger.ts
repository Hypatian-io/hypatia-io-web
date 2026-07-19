export const logEvent = async (level: 'info' | 'warning' | 'error', message: string, metadata: any = {}) => {
  const consoleMethod = level === 'warning' ? 'warn' : level;
  console[consoleMethod](`[${level.toUpperCase()}] ${message}`, metadata);
  try {
    await fetch('/api/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level, message, metadata })
    });
  } catch (err) {
    console.error("Failed to push frontend logs to backend:", err);
  }
};
