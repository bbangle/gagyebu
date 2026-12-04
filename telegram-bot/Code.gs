/**
 * Gagyebu Telegram bot (Google Apps Script edition)
 *
 * Saves photos and notes from a family Telegram group into this Google Sheet
 * (log tab) and Google Drive, and posts the ledger's questions back to the group.
 * Runs inside Google: no server, no Google Cloud project.
 *
 * Install: open your ledger sheet > Extensions > Apps Script, replace Code.gs with
 * this file, save, reload the sheet, then use the "Ledger bot / 가계부 봇" menu.
 * Full guide: docs/version-a-telegram.md
 *
 * The bot token is kept in Script properties, never in the sheet.
 * MIT License.
 */

var POLL_MINUTES = 5; // 1, 5, 10, 15 or 30

var L = {
  ko: {
    settings: '설정', log: '기록', questions: '질문',
    logHeader: ['기록ID', '시각', '보낸사람', '종류', '내용', '사진링크', '사진파일ID', '텔레그램메시지ID', '앨범ID', '상태', '메모'],
    qHeader: ['질문ID', '만든시각', '종류', '기록ID', '사진파일ID', '내용', '텔레그램메시지ID', '상태', '답변', '답변자', '답변시각'],
    settingsHeader: ['key', 'value', 'note', 'extra'],
    typeText: '텍스트', typePhoto: '사진',
    stNew: '새로', stCancelled: '취소',
    qPending: '대기', qSent: '보냄', qAnswered: '답변됨',
    kindQuestion: '질문', kindNotice: '알림',
    cancelWords: ['취소', '삭제', '지워', '지워줘', '취소해줘'],
    photoFolder: '가계부봇 사진',
    menu: '가계부 봇',
    m1: '1. 시트 준비', m2: '2. 봇 토큰 넣기', m3: '3. 봇 시작', mCheck: '지금 확인', mStatus: '상태 보기', mStop: '봇 멈추기',
    askToken: 'BotFather에게 받은 봇 토큰을 붙여 넣으세요.\n(시트에는 저장되지 않고 이 스크립트에만 저장돼요)',
    tokenOk: function (n) { return '토큰 확인 완료: @' + n + '\n이제 메뉴에서 "3. 봇 시작"을 누르세요.'; },
    tokenBad: '토큰이 맞지 않아요. BotFather에서 다시 복사해 주세요.',
    needToken: '먼저 "2. 봇 토큰 넣기"를 해 주세요.',
    started: function (m) { return '봇을 시작했어요. ' + m + '분마다 그룹방을 확인해요.\n그룹방에 봇을 초대하고 /connect 를 보내 주세요.'; },
    stopped: '봇을 멈췄어요.',
    setupDone: '시트를 준비했어요: 설정·기록·질문 탭과 사진 폴더.',
    status: function (s) { return '토큰: ' + s.token + '\n연결된 그룹방: ' + s.chat + '\n자동 확인: ' + s.trigger + '\n마지막 확인: ' + s.last; },
    yes: '있음', no: '없음', running: '켜짐', off: '꺼짐',
    connected: '이 방을 가계부 방으로 연결했어요. 결제 캡처나 "점심 12000" 같은 글을 올려 주세요. 사용법: /help',
    otherChat: '이 봇은 이미 다른 방에 연결돼 있어요.',
    help: '가계부 봇 사용법\n' +
      '• 결제 캡처·영수증 사진이나 "점심 12000" 같은 글을 올리면 저장돼요 (👍).\n' +
      '• 잘못 올린 건 그 메시지에 답장으로 "취소" (👌).\n' +
      '• 정리할 때 애매한 건 제가 물어볼게요. 그 메시지에 답장으로 알려 주세요 (✍).\n' +
      '• /name 이름 : 가계부에 보일 내 이름 정하기\n' +
      '• /status : 봇 상태',
    nameSet: function (n) { return '이제 가계부에 "' + n + '"(으)로 적을게요.'; },
    nameUsage: '이렇게 써 주세요: /name 민수',
    statusChat: function (n) { return '동작 중이에요. 정리 안 된 기록: ' + n + '건'; },
    caption: function (t) { return '❓ 가계부 확인\n' + t + '\n\n이 메시지에 답장으로 알려 주세요. (예: 식비 12000 / 맞아 / 빼줘)'; }
  },
  en: {
    settings: 'Settings', log: 'Log', questions: 'Questions',
    logHeader: ['Record ID', 'Time', 'Sender', 'Type', 'Content', 'Photo link', 'Photo file ID', 'Telegram message ID', 'Album ID', 'Status', 'Memo'],
    qHeader: ['Question ID', 'Created', 'Kind', 'Record ID', 'Photo file ID', 'Text', 'Telegram message ID', 'Status', 'Answer', 'Answered by', 'Answered at'],
    settingsHeader: ['key', 'value', 'note', 'extra'],
    typeText: 'text', typePhoto: 'photo',
    stNew: 'new', stCancelled: 'cancelled',
    qPending: 'pending', qSent: 'sent', qAnswered: 'answered',
    kindQuestion: 'question', kindNotice: 'notice',
    cancelWords: ['cancel', 'delete', 'undo', 'remove'],
    photoFolder: 'Ledger bot photos',
    menu: 'Ledger bot',
    m1: '1. Prepare sheet', m2: '2. Enter bot token', m3: '3. Start bot', mCheck: 'Check now', mStatus: 'Status', mStop: 'Stop bot',
    askToken: 'Paste the bot token you got from BotFather.\n(It is stored in this script only, not in the sheet.)',
    tokenOk: function (n) { return 'Token OK: @' + n + '\nNow choose "3. Start bot" in the menu.'; },
    tokenBad: 'That token did not work. Copy it again from BotFather.',
    needToken: 'Do "2. Enter bot token" first.',
    started: function (m) { return 'Bot started. It checks the group every ' + m + ' minutes.\nAdd the bot to your group and send /connect there.'; },
    stopped: 'Bot stopped.',
    setupDone: 'Sheet prepared: Settings, Log and Questions tabs and a photo folder.',
    status: function (s) { return 'Token: ' + s.token + '\nConnected group: ' + s.chat + '\nAuto check: ' + s.trigger + '\nLast check: ' + s.last; },
    yes: 'set', no: 'not set', running: 'on', off: 'off',
    connected: 'This group is now the ledger group. Post payment screenshots or notes like "lunch 12". Help: /help',
    otherChat: 'This bot is already connected to another group.',
    help: 'Ledger bot\n' +
      '• Post a receipt or payment screenshot, or a note like "lunch 12.50". It is saved (👍).\n' +
      '• Posted by mistake? Reply "cancel" to that message (👌).\n' +
      '• When the ledger is organized I ask about unclear items. Reply to my message (✍).\n' +
      '• /name Alex : set the name shown in the ledger\n' +
      '• /status : bot status',
    nameSet: function (n) { return 'Got it, I will write "' + n + '" in the ledger.'; },
    nameUsage: 'Use it like this: /name Alex',
    statusChat: function (n) { return 'Running. Records not organized yet: ' + n; },
    caption: function (t) { return '❓ Ledger check\n' + t + '\n\nReply to this message. (e.g. Food 12 / yes / skip)'; }
  }
};

// ---------- menu ----------

function onOpen() {
  var t = T();
  SpreadsheetApp.getUi().createMenu(t.menu)
    .addItem(t.m1, 'setupSheet')
    .addItem(t.m2, 'enterToken')
    .addItem(t.m3, 'startBot')
    .addSeparator()
    .addItem(t.mCheck, 'poll')
    .addItem(t.mStatus, 'showStatus')
    .addItem(t.mStop, 'stopBot')
    .addToUi();
}

function setupSheet() {
  var ui = SpreadsheetApp.getUi();
  var lang = getSetting('language');
  if (!lang) {
    var r = ui.prompt('Language / 언어', 'Type ko (한국어) or en (English)', ui.ButtonSet.OK_CANCEL);
    if (r.getSelectedButton() !== ui.Button.OK) return;
    lang = r.getResponseText().trim().toLowerCase() === 'en' ? 'en' : 'ko';
  }
  PropertiesService.getScriptProperties().setProperty('LANG', lang);
  var t = L[lang];
  var ss = SpreadsheetApp.getActive();
  ensureSheet(ss, t.settings, t.settingsHeader);
  ensureSheet(ss, t.log, t.logHeader);
  ensureSheet(ss, t.questions, t.qHeader);
  if (!getSetting('app')) setSetting('app', 'gagyebu');
  if (!getSetting('language')) setSetting('language', lang);
  if (!getSetting('version')) setSetting('version', 'A');
  if (!getSetting('timezone')) setSetting('timezone', ss.getSpreadsheetTimeZone());
  if (!getSetting('photo_folder_id')) {
    var folder = DriveApp.createFolder(t.photoFolder);
    setSetting('photo_folder_id', folder.getId());
  }
  onOpen();
  ui.alert(t.setupDone);
}

function enterToken() {
  var ui = SpreadsheetApp.getUi();
  var t = T();
  var r = ui.prompt(t.m2, t.askToken, ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var token = r.getResponseText().trim();
  var me = tgRaw(token, 'getMe', {});
  if (!me || !me.ok) { ui.alert(t.tokenBad); return; }
  var props = PropertiesService.getScriptProperties();
  props.setProperty('BOT_TOKEN', token);
  props.setProperty('BOT_ID', String(me.result.id));
  props.deleteProperty('OFFSET');
  tgRaw(token, 'deleteWebhook', {}); // polling and webhooks can't be used together
  ui.alert(t.tokenOk(me.result.username));
}

function startBot() {
  var t = T();
  if (!token_()) { SpreadsheetApp.getUi().alert(t.needToken); return; }
  stopTriggers_();
  ScriptApp.newTrigger('poll').timeBased().everyMinutes(POLL_MINUTES).create();
  SpreadsheetApp.getUi().alert(t.started(POLL_MINUTES));
}

function stopBot() {
  stopTriggers_();
  SpreadsheetApp.getUi().alert(T().stopped);
}

function showStatus() {
  var t = T();
  var hasTrigger = ScriptApp.getProjectTriggers().some(function (tr) { return tr.getHandlerFunction() === 'poll'; });
  SpreadsheetApp.getUi().alert(t.status({
    token: token_() ? t.yes : t.no,
    chat: getSetting('telegram_chat_id') || t.no,
    trigger: hasTrigger ? t.running : t.off,
    last: getSetting('bot_last_poll') || '-'
  }));
}

function stopTriggers_() {
  ScriptApp.getProjectTriggers().forEach(function (tr) {
    if (tr.getHandlerFunction() === 'poll') ScriptApp.deleteTrigger(tr);
  });
}

// ---------- polling ----------

function poll() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    if (!token_()) return;
    var props = PropertiesService.getScriptProperties();
    var offset = Number(props.getProperty('OFFSET') || 0);
    var res = tg('getUpdates', { offset: offset, timeout: 0, allowed_updates: ['message', 'edited_message'] });
    var updates = (res && res.result) || [];
    for (var i = 0; i < updates.length; i++) {
      var u = updates[i];
      try {
        if (u.message) onMessage_(u.message);
        else if (u.edited_message) onEdit_(u.edited_message);
      } catch (e) {
        console.error('update ' + u.update_id + ' failed: ' + e);
      }
      props.setProperty('OFFSET', String(u.update_id + 1));
    }
    sendOutbox_();
    setSetting('bot_last_poll', now_());
  } finally {
    lock.releaseLock();
  }
}

function onMessage_(msg) {
  var t = T();
  var chatId = String(msg.chat.id);
  var bound = getSetting('telegram_chat_id');
  var text = msg.text || msg.caption || '';
  var cmd = text.trim().split(/\s+/)[0].split('@')[0].toLowerCase();

  if (cmd === '/connect') {
    if (!bound) { setSetting('telegram_chat_id', chatId); reply_(msg, t.connected); }
    else if (bound !== chatId) reply_(msg, t.otherChat);
    else reply_(msg, t.connected);
    return;
  }
  if (!bound || bound !== chatId) return;
  if (!msg.from || msg.from.is_bot) return;

  if (cmd === '/help' || cmd === '/start') { reply_(msg, t.help); return; }
  if (cmd === '/status') { reply_(msg, t.statusChat(countNew_())); return; }
  if (cmd === '/name') {
    var name = text.trim().split(/\s+/).slice(1).join(' ').trim();
    if (!name) { reply_(msg, t.nameUsage); return; }
    setMemberName_(msg.from.id, name);
    reply_(msg, t.nameSet(name));
    return;
  }
  if (cmd.charAt(0) === '/') return;

  var who = memberName_(msg.from);
  var when = fmtTime_(msg.date);

  // Replies: answer to a bot question, or "cancel" on one's own record
  var rt = msg.reply_to_message;
  if (rt) {
    var botId = PropertiesService.getScriptProperties().getProperty('BOT_ID');
    if (rt.from && String(rt.from.id) === botId) {
      var qRow = findQuestionRow_(rt.message_id);
      if (qRow) {
        setCells_(t.questions, qRow, { 8: t.qAnswered, 9: text, 10: who, 11: when });
        react_(msg, '✍');
        return;
      }
    }
    if (!msg.photo && isCancel_(text)) {
      var lRow = findLogRow_(chatId + '-' + rt.message_id);
      if (lRow) {
        setCells_(t.log, lRow, { 10: t.stCancelled, 11: who + ' ' + when });
        react_(msg, '👌');
        return;
      }
    }
  }

  var rid = chatId + '-' + msg.message_id;
  if (findLogRow_(rid)) return; // already saved

  var kind = t.typeText, link = '', fileId = '';
  var tgFile = null, ext = '.jpg';
  if (msg.photo && msg.photo.length) {
    tgFile = msg.photo[msg.photo.length - 1].file_id;
  } else if (msg.document && /^image\//.test(msg.document.mime_type || '')) {
    tgFile = msg.document.file_id;
    var m = /(\.[A-Za-z0-9]+)$/.exec(msg.document.file_name || '');
    if (m) ext = m[1];
  }
  if (tgFile) {
    kind = t.typePhoto;
    var saved = savePhoto_(tgFile, msg, who, ext);
    link = saved.link; fileId = saved.id;
  } else if (!text.trim()) {
    return; // stickers, voice, etc.
  }

  sheet_(t.log).appendRow([rid, when, who, kind, text, link, fileId, String(msg.message_id), msg.media_group_id || '', t.stNew, '']);
  if (looksLikeExpense_(text, !!tgFile)) react_(msg, '👍');
}

function onEdit_(msg) {
  var t = T();
  if (String(msg.chat.id) !== getSetting('telegram_chat_id')) return;
  var row = findLogRow_(msg.chat.id + '-' + msg.message_id);
  if (row) setCells_(t.log, row, { 5: msg.text || msg.caption || '', 11: 'edited ' + fmtTime_(msg.edit_date || msg.date) });
}

// ---------- outbox: questions and notices ----------

function sendOutbox_() {
  var t = T();
  var chat = getSetting('telegram_chat_id');
  if (!chat) return;
  var sh = sheet_(t.questions);
  var last = sh.getLastRow();
  if (last < 2) return;
  var rows = sh.getRange(2, 1, last - 1, 11).getValues();
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (String(r[7]).trim() !== t.qPending) continue;
    try {
      var ids = [];
      if (String(r[2]).trim() === t.kindNotice) {
        ids.push(tg('sendMessage', { chat_id: chat, text: String(r[5]) }).result.message_id);
      } else {
        var cap = t.caption(String(r[5]).trim());
        var photoId = String(r[4]).trim();
        if (photoId) {
          var blob = DriveApp.getFileById(photoId).getBlob();
          if (cap.length <= 1000) {
            ids.push(tgPhoto_(chat, blob, cap).result.message_id);
          } else {
            var p = tgPhoto_(chat, blob, '').result.message_id;
            ids.push(p);
            ids.push(tg('sendMessage', { chat_id: chat, text: cap, reply_to_message_id: p }).result.message_id);
          }
        } else {
          ids.push(tg('sendMessage', { chat_id: chat, text: cap }).result.message_id);
        }
      }
      setCells_(t.questions, i + 2, { 7: ids.join(','), 8: t.qSent });
    } catch (e) {
      console.error('question row ' + (i + 2) + ' failed: ' + e);
    }
  }
}

// ---------- sheet helpers ----------

function T() {
  var lang = PropertiesService.getScriptProperties().getProperty('LANG');
  if (!lang) {
    lang = SpreadsheetApp.getActive().getSheetByName('Settings') ? 'en' : 'ko';
  }
  return L[lang] || L.ko;
}

function sheet_(name) { return SpreadsheetApp.getActive().getSheetByName(name); }

function ensureSheet(ss, name, header) {
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(header);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, header.length).setFontWeight('bold');
  }
  return sh;
}

function settingsRows_() {
  var sh = sheet_(T().settings);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues();
}

function getSetting(key) {
  var rows = settingsRows_();
  for (var i = 0; i < rows.length; i++) if (rows[i][0] === key) return String(rows[i][1]);
  return '';
}

function setSetting(key, value) {
  var sh = sheet_(T().settings);
  var rows = settingsRows_();
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] === key) { sh.getRange(i + 2, 2).setValue(value); return; }
  }
  sh.appendRow([key, value, '', '']);
}

function memberName_(from) {
  var rows = settingsRows_();
  var id = String(from.id);
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] === 'member' && String(rows[i][2]) === id) return String(rows[i][1]);
  }
  var name = from.first_name || from.username || id;
  sheet_(T().settings).appendRow(['member', name, id, '']);
  return name;
}

function setMemberName_(userId, name) {
  var sh = sheet_(T().settings);
  var rows = settingsRows_();
  var id = String(userId);
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] === 'member' && String(rows[i][2]) === id) { sh.getRange(i + 2, 2).setValue(name); return; }
  }
  sh.appendRow(['member', name, id, '']);
}

function findLogRow_(rid) {
  var sh = sheet_(T().log);
  var last = sh.getLastRow();
  if (last < 2) return 0;
  var ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === rid) return i + 2;
  return 0;
}

function findQuestionRow_(telegramMessageId) {
  var t = T();
  var sh = sheet_(t.questions);
  var last = sh.getLastRow();
  if (last < 2) return 0;
  var rows = sh.getRange(2, 1, last - 1, 11).getValues();
  var target = String(telegramMessageId);
  for (var i = 0; i < rows.length; i++) {
    var ids = String(rows[i][6]).split(',').map(function (x) { return x.trim(); });
    var st = String(rows[i][7]).trim();
    if (ids.indexOf(target) >= 0 && String(rows[i][2]).trim() !== t.kindNotice && (st === t.qSent || st === t.qAnswered)) return i + 2;
  }
  return 0;
}

function countNew_() {
  var t = T();
  var sh = sheet_(t.log);
  var last = sh.getLastRow();
  if (last < 2) return 0;
  return sh.getRange(2, 10, last - 1, 1).getValues().filter(function (r) { return r[0] === t.stNew; }).length;
}

function setCells_(sheetName, row, colValues) {
  var sh = sheet_(sheetName);
  Object.keys(colValues).forEach(function (c) { sh.getRange(row, Number(c)).setValue(colValues[c]); });
}

// ---------- record helpers ----------

function looksLikeExpense_(text, hasPhoto) {
  if (hasPhoto) return true;
  var s = (text || '').trim();
  if (!s || /[?？]$/.test(s)) return false;
  return /\d/.test(s) || /만원|천원/.test(s);
}

function isCancel_(text) {
  var s = (text || '').trim().replace(/[.!]+$/, '').replace(/\s/g, '').toLowerCase();
  return T().cancelWords.indexOf(s) >= 0;
}

function tz_() { return getSetting('timezone') || SpreadsheetApp.getActive().getSpreadsheetTimeZone(); }
function fmtTime_(unix) { return Utilities.formatDate(new Date(unix * 1000), tz_(), 'yyyy-MM-dd HH:mm:ss'); }
function now_() { return Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd HH:mm:ss'); }

function savePhoto_(tgFileId, msg, who, ext) {
  var info = tg('getFile', { file_id: tgFileId }).result;
  var url = 'https://api.telegram.org/file/bot' + token_() + '/' + info.file_path;
  var blob = UrlFetchApp.fetch(url).getBlob();
  var m = /(\.[A-Za-z0-9]+)$/.exec(info.file_path || '');
  if (m) ext = m[1];
  var stamp = Utilities.formatDate(new Date(msg.date * 1000), tz_(), 'yyyyMMdd_HHmmss');
  blob.setName(stamp + '_' + who + '_' + msg.message_id + ext);
  var file = monthFolder_(msg.date).createFile(blob);
  return { id: file.getId(), link: file.getUrl() };
}

function monthFolder_(unix) {
  var month = Utilities.formatDate(new Date(unix * 1000), tz_(), 'yyyy-MM');
  var root = DriveApp.getFolderById(getSetting('photo_folder_id'));
  var it = root.getFoldersByName(month);
  return it.hasNext() ? it.next() : root.createFolder(month);
}

// ---------- Telegram API ----------

function token_() { return PropertiesService.getScriptProperties().getProperty('BOT_TOKEN'); }

function tgRaw(token, method, payload) {
  var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/' + method, {
    method: 'post', contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true
  });
  try { return JSON.parse(res.getContentText()); } catch (e) { return null; }
}

function tg(method, payload) {
  var r = tgRaw(token_(), method, payload);
  if (!r || !r.ok) throw new Error(method + ' failed: ' + (r ? r.description : 'no response'));
  return r;
}

function tgPhoto_(chat, blob, caption) {
  var form = { chat_id: String(chat), photo: blob };
  if (caption) form.caption = caption;
  var res = UrlFetchApp.fetch('https://api.telegram.org/bot' + token_() + '/sendPhoto', {
    method: 'post', payload: form, muteHttpExceptions: true
  });
  var r = JSON.parse(res.getContentText());
  if (!r.ok) throw new Error('sendPhoto failed: ' + r.description);
  return r;
}

function reply_(msg, text) {
  try { tg('sendMessage', { chat_id: msg.chat.id, text: text, reply_to_message_id: msg.message_id }); } catch (e) { console.error(e); }
}

function react_(msg, emoji) {
  try { tg('setMessageReaction', { chat_id: msg.chat.id, message_id: msg.message_id, reaction: [{ type: 'emoji', emoji: emoji }] }); } catch (e) { /* reactions are optional */ }
}
