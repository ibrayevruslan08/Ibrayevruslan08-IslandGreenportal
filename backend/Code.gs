/**
 * Island Green agent portal · backend (Google Apps Script bound to a Google Sheet).
 * Sheets "Agents" and "Offers" are created on first run. See SETUP.md.
 * Passwords never reach the server in plain text: the browser sends a SHA-256 hash.
 * Offers contain no client personal data — only units, prices and the payment plan.
 */
const AGENT_COLS = ['id', 'created', 'fn', 'ln', 'agency', 'role', 'city', 'email', 'phone', 'web', 'hash', 'token', 'updated'];
const OFFER_COLS = ['id', 'agentId', 'agent', 'name', 'units', 'total', 'brand', 'status', 'created', 'updated', 'json'];
const PUBLIC = ['id', 'created', 'fn', 'ln', 'agency', 'role', 'city', 'email', 'phone', 'web', 'token'];

function sheet_(name, cols) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name); sh.appendRow(cols); sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, cols.length).setFontWeight('bold').setBackground('#1B2B46').setFontColor('#E9D7A8');
  }
  return sh;
}
function rows_(sh, cols) {
  const v = sh.getDataRange().getValues(); v.shift();
  return v.map((r, i) => { const o = { _row: i + 2 }; cols.forEach((c, j) => o[c] = r[j]); return o; });
}
const norm_ = p => String(p || '').replace(/\D/g, '');
const out_ = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const pub_ = a => { const o = {}; PUBLIC.forEach(c => o[c] = a[c] instanceof Date ? a[c].toISOString() : String(a[c] ?? '').replace(/^'/, '')); return o; };
function write_(sh, cols, rec, row) { const v = cols.map(c => rec[c] ?? ''); if (row) sh.getRange(row, 1, 1, v.length).setValues([v]); else sh.appendRow(v); }
function offersOf_(agentId) {
  return rows_(sheet_('Offers', OFFER_COLS), OFFER_COLS).filter(o => o.agentId === agentId)
    .map(o => { try { return JSON.parse(o.json); } catch (e) { return null; } }).filter(Boolean);
}
function auth_(list, b) { return list.find(x => norm_(x.phone) === norm_(b.phone) && b.token && x.token === b.token); }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const ag = sheet_('Agents', AGENT_COLS), list = rows_(ag, AGENT_COLS);
    const now = new Date().toISOString();

    if (b.action === 'register') {
      const a = b.agent || {};
      if (norm_(a.phone).length < 8 || !b.hash) return out_({ ok: false, error: 'phone' });
      if (list.some(x => norm_(x.phone) === norm_(a.phone))) return out_({ ok: false, error: 'exists' });
      const rec = { id: 'AG' + Date.now().toString(36), created: now, fn: a.fn, ln: a.ln, agency: a.agency, role: a.role || '', city: a.city, email: a.email,
        phone: "'" + a.phone, web: a.web || '', hash: b.hash, token: Utilities.getUuid(), updated: now };
      write_(ag, AGENT_COLS, rec);
      return out_({ ok: true, id: rec.id, token: rec.token });
    }
    if (b.action === 'login') {
      const a = list.find(x => norm_(x.phone) === norm_(b.phone));
      if (!a || a.hash !== b.hash) return out_({ ok: false, error: 'auth' });
      a.token = Utilities.getUuid(); a.updated = now; write_(ag, AGENT_COLS, a, a._row);
      return out_({ ok: true, agent: pub_(a), offers: offersOf_(a.id) });
    }
    const me = auth_(list, b);
    if (!me) return out_({ ok: false, error: 'auth' });

    if (b.action === 'profile') {
      const p = b.agent || {};
      ['fn', 'ln', 'agency', 'role', 'city', 'email', 'web'].forEach(k => { if (p[k] != null) me[k] = p[k]; });
      me.updated = now; write_(ag, AGENT_COLS, me, me._row);
      return out_({ ok: true });
    }
    if (b.action === 'saveOffer') {
      const o = b.offer || {}, s = b.summary || {}, sh = sheet_('Offers', OFFER_COLS);
      const ex = rows_(sh, OFFER_COLS).find(x => x.id === o.id && x.agentId === me.id);
      write_(sh, OFFER_COLS, { id: o.id, agentId: me.id, agent: me.fn + ' ' + me.ln + ' (' + me.agency + ')', name: s.name || '', units: s.units || '', total: s.total || 0,
        brand: o.brand === 'agent' ? 'без логотипа' : 'с логотипом', status: o.status || 'draft', created: o.created || now, updated: now, json: JSON.stringify(o) }, ex && ex._row);
      return out_({ ok: true });
    }
    if (b.action === 'deleteOffer') {
      const sh = sheet_('Offers', OFFER_COLS), ex = rows_(sh, OFFER_COLS).find(x => x.id === b.id && x.agentId === me.id);
      if (ex) sh.deleteRow(ex._row);
      return out_({ ok: true });
    }
    return out_({ ok: false, error: 'action' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}
function doGet() { return out_({ ok: true, service: 'Island Green agent portal' }); }
function setup() { sheet_('Agents', AGENT_COLS); sheet_('Offers', OFFER_COLS); }
