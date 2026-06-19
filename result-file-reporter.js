const fs = require('fs');
const path = require('path');

class ResultFileReporter {
  constructor(options = {}) {
    this.outputDir = options.outputDir || 'test-results';
  }

  onBegin() {
    fs.mkdirSync(this.outputDir, { recursive: true });
  }

  onTestEnd(test, result) {
    const timestamp = this._formatTimestamp(new Date());
    const safeTitle = this._sanitizeFileName(test.title || 'unnamed-test');
    const fileName = `${safeTitle}__${timestamp}.txt`;
    const filePath = path.join(this.outputDir, fileName);

    const errorText = result.error
      ? `${result.error.message || ''}\n${result.error.stack || ''}`.trim()
      : '';

    const content = [
      `title: ${test.title}`,
      `status: ${result.status}`,
      `durationMs: ${result.duration}`,
      `retry: ${result.retry}`,
      `project: ${test.parent && test.parent.project ? test.parent.project().name : ''}`,
      `startedAt: ${result.startTime ? result.startTime.toISOString() : ''}`,
      `timestamp: ${new Date().toISOString()}`,
      errorText ? `error:\n${errorText}` : 'error:'
    ].join('\n');

    fs.writeFileSync(filePath, content, 'utf8');
  }

  _sanitizeFileName(value) {
    return value
      .trim()
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '-')
      .replace(/\s+/g, '_')
      .replace(/-+/g, '-')
      .replace(/^[-_.]+|[-_.]+$/g, '')
      .slice(0, 120) || 'test';
  }

  _formatTimestamp(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const hh = String(date.getHours()).padStart(2, '0');
    const mi = String(date.getMinutes()).padStart(2, '0');
    const ss = String(date.getSeconds()).padStart(2, '0');
    const ms = String(date.getMilliseconds()).padStart(3, '0');
    return `${yyyy}${mm}${dd}-${hh}${mi}${ss}-${ms}`;
  }
}

module.exports = ResultFileReporter;