const MAX_MESSAGE_LENGTH = 26;
const MAX_FETCH_LIMIT = 40;

export async function onRequestGet(context) {
  const { env, request } = context;
  const db = env.FEEDBACK_DB;

  if (!db) {
    return json({ error: "D1 binding FEEDBACK_DB is not configured." }, 500);
  }

  const url = new URL(request.url);
  const rawLimit = Number(url.searchParams.get("limit") || 20);
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(rawLimit, 1), MAX_FETCH_LIMIT)
    : 20;

  const result = await db
    .prepare(
      `
        SELECT id, session_id, content, created_at
        FROM blackboard_messages
        WHERE revoked_at IS NULL
        ORDER BY id DESC
        LIMIT ?
      `
    )
    .bind(limit)
    .all();

  const messages = (result.results || []).reverse();

  return json({ messages });
}

export async function onRequestPost(context) {
  const { env, request } = context;
  const db = env.FEEDBACK_DB;

  if (!db) {
    return json({ error: "D1 binding FEEDBACK_DB is not configured." }, 500);
  }

  let payload;

  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON body." }, 400);
  }

  const sessionId = normalizeSessionId(payload.sessionId);
  const content = normalizeContent(payload.content);

  if (!sessionId) {
    return json({ error: "Missing sessionId." }, 400);
  }

  if (!content) {
    return json({ error: "Message content is required." }, 400);
  }

  const createdAt = Date.now();
  const insertResult = await db
    .prepare(
      `
        INSERT INTO blackboard_messages (session_id, content, created_at)
        VALUES (?, ?, ?)
      `
    )
    .bind(sessionId, content, createdAt)
    .run();

  return json(
    {
      message: {
        id: insertResult.meta.last_row_id,
        session_id: sessionId,
        content,
        created_at: createdAt
      }
    },
    201
  );
}

export async function onRequestDelete(context) {
  const { env, request } = context;
  const db = env.FEEDBACK_DB;

  if (!db) {
    return json({ error: "D1 binding FEEDBACK_DB is not configured." }, 500);
  }

  let payload;

  try {
    payload = await request.json();
  } catch {
    payload = {};
  }

  const sessionId = normalizeSessionId(payload.sessionId);
  const requestedId = normalizeId(payload.messageId);

  if (!sessionId) {
    return json({ error: "Missing sessionId." }, 400);
  }

  const target = requestedId
    ? await db
        .prepare(
          `
            SELECT id
            FROM blackboard_messages
            WHERE id = ?
              AND session_id = ?
              AND revoked_at IS NULL
            LIMIT 1
          `
        )
        .bind(requestedId, sessionId)
        .first()
    : await db
        .prepare(
          `
            SELECT id
            FROM blackboard_messages
            WHERE session_id = ?
              AND revoked_at IS NULL
            ORDER BY id DESC
            LIMIT 1
          `
        )
        .bind(sessionId)
        .first();

  if (!target?.id) {
    return json({ error: "No active message available to revoke." }, 404);
  }

  await db
    .prepare(
      `
        UPDATE blackboard_messages
        SET revoked_at = ?
        WHERE id = ?
      `
    )
    .bind(Date.now(), target.id)
    .run();

  return json({ revokedId: target.id });
}

function normalizeContent(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, MAX_MESSAGE_LENGTH);
}

function normalizeSessionId(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, 80);
}

function normalizeId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}
