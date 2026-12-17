// Общая логика приёма заявки: её используют и api/submit.js, и dev-сервер Vite.
// Секреты берутся только из переменных окружения, см. .env.example.

const FEISHU_API = 'https://open.feishu.cn/open-apis';

const FIELDS = {
  companyName: { max: 200, required: true },
  contactPerson: { max: 100, required: true },
  position: { max: 100, required: true },
  email: { max: 254, required: true },
  mobile: { max: 40, required: true },
  website: { max: 300 },
  industry: { max: 50 },
  needs: { max: 300 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSubmission(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { errors: ['body'] };
  }

  const data = {};
  const errors = [];

  for (const [name, rule] of Object.entries(FIELDS)) {
    const raw = input[name] ?? '';
    const value = typeof raw === 'string' ? raw.trim() : null;
    if (value === null || value.length > rule.max || (rule.required && !value)) {
      errors.push(name);
    } else {
      data[name] = value;
    }
  }

  if (data.email && !EMAIL_RE.test(data.email)) errors.push('email');

  const markets = input.markets ?? [];
  if (
    !Array.isArray(markets) ||
    markets.length > 20 ||
    markets.some((m) => typeof m !== 'string' || m.length > 50)
  ) {
    errors.push('markets');
  } else {
    data.markets = markets.filter(Boolean);
  }

  return errors.length ? { errors } : { data };
}

async function postJson(url, body, { headers, signal }) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal,
  });
  const result = await response.json();
  if (!response.ok || result.code !== 0) {
    throw new Error(`Feishu HTTP ${response.status}, code ${result.code}: ${result.msg}`);
  }
  return result;
}

async function saveToBitable(data, env) {
  const { FEISHU_APP_ID, FEISHU_APP_SECRET, FEISHU_BITABLE_APP_TOKEN, FEISHU_BITABLE_TABLE_ID } = env;
  if (!FEISHU_APP_ID || !FEISHU_APP_SECRET || !FEISHU_BITABLE_APP_TOKEN || !FEISHU_BITABLE_TABLE_ID) {
    throw new Error('Bitable environment variables are not set');
  }

  const signal = AbortSignal.timeout(15000);
  const { tenant_access_token: token } = await postJson(
    `${FEISHU_API}/auth/v3/tenant_access_token/internal`,
    { app_id: FEISHU_APP_ID, app_secret: FEISHU_APP_SECRET },
    { signal },
  );

  await postJson(
    `${FEISHU_API}/bitable/v1/apps/${FEISHU_BITABLE_APP_TOKEN}/tables/${FEISHU_BITABLE_TABLE_ID}/records`,
    {
      fields: {
        'Company': data.companyName,
        'Contact Person': data.contactPerson,
        'Position': data.position,
        'Email': data.email,
        'Mobile': data.mobile,
        'Website': data.website,
        'Industry': data.industry,
        'Markets': data.markets.join(', '),
        'Needs': data.needs,
      },
    },
    { headers: { Authorization: `Bearer ${token}` }, signal },
  );
}

function buildBotText(data, savedToTable) {
  // Feishu разбирает теги вроде <at user_id="all">: не даём посетителю упомянуть весь чат.
  const safe = (value) => value.replaceAll('<', '＜').replaceAll('>', '＞');
  const lines = [
    '🆕 Новая заявка с сайта CEBC!',
    '',
    `🏢 Компания: ${safe(data.companyName)}`,
    `👤 Имя: ${safe(data.contactPerson)}`,
    `💼 Должность: ${safe(data.position)}`,
    `📧 Email: ${safe(data.email)}`,
    `📱 Телефон: ${safe(data.mobile)}`,
    `🌐 Сайт: ${safe(data.website) || 'Не указан'}`,
    `🏭 Отрасль: ${safe(data.industry) || 'Не указана'}`,
    `🌍 Интересующие рынки: ${safe(data.markets.join(', ')) || 'Не указаны'}`,
    '📝 Потребности:',
    safe(data.needs) || 'Нет дополнительных деталей',
  ];
  if (!savedToTable) {
    lines.push('', '⚠️ Не удалось подтвердить запись в таблицу. Проверьте её и при необходимости внесите заявку вручную.');
  }
  return lines.join('\n');
}

async function notifyBot(data, savedToTable, env) {
  if (!env.FEISHU_BOT_WEBHOOK_URL) throw new Error('FEISHU_BOT_WEBHOOK_URL is not set');
  await postJson(
    env.FEISHU_BOT_WEBHOOK_URL,
    { msg_type: 'text', content: { text: buildBotText(data, savedToTable) } },
    { signal: AbortSignal.timeout(5000) },
  );
}

// Заявка принята, если дошла хотя бы в одно место: иначе клиент отправит её повторно и появится дубль.
export async function handleSubmission(input, env, { dryRun = false } = {}) {
  // Поле-ловушка скрыто от людей, его заполняют только боты. Отвечаем успехом, чтобы бот не подбирал обход.
  if (input?.refCode) {
    console.warn('[api/submit] Заявка отброшена: заполнено поле-ловушка');
    return { status: 200, body: { success: true } };
  }

  const { data, errors } = validateSubmission(input);
  if (errors) return { status: 400, body: { error: 'Invalid data', fields: errors } };

  if (dryRun) {
    console.log('[api/submit] Тестовый режим, в Feishu ничего не отправлено:', data);
    return { status: 200, body: { success: true, dryRun: true } };
  }

  let saved = false;
  let notified = false;

  try {
    await saveToBitable(data, env);
    saved = true;
  } catch (error) {
    console.error('Bitable error:', error.message);
  }

  try {
    await notifyBot(data, saved, env);
    notified = true;
  } catch (error) {
    console.error('Bot webhook error:', error.message);
  }

  if (!saved && !notified) return { status: 502, body: { error: 'Submission was not delivered' } };
  return { status: 200, body: { success: true } };
}
