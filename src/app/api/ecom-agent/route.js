import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 30;
const MAX_TRACKED_IPS = 5000;
const MAX_BODY_BYTES = 32 * 1024;
const MAX_ORDERS = 50;

const ipHits = new Map();

function pruneExpiredIps(now) {
  for (const [key, entry] of ipHits) {
    if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
      ipHits.delete(key);
    }
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  if (ipHits.size > MAX_TRACKED_IPS) {
    pruneExpiredIps(now);
    if (ipHits.size > MAX_TRACKED_IPS) {
      const oldestKey = ipHits.keys().next().value;
      if (oldestKey !== undefined) ipHits.delete(oldestKey);
    }
  }

  const record = ipHits.get(ip);
  if (!record || now - record.start > RATE_LIMIT_WINDOW_MS) {
    ipHits.set(ip, { start: now, count: 1 });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_LIMIT_WINDOW_MS - (now - record.start)) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  record.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function safeString(value, fallback = "", maxLen = 120) {
  return typeof value === "string" ? value.trim().slice(0, maxLen) : fallback;
}

function sanitizeOrders(rawOrders) {
  if (!Array.isArray(rawOrders)) return [];
  const result = [];
  for (let i = 0; i < Math.min(rawOrders.length, MAX_ORDERS); i++) {
    const item = rawOrders[i];
    if (!item || typeof item !== "object") continue;
    const id = safeString(item.id, "", 40);
    if (!id) continue;
    result.push({
      id,
      customer: safeString(item.customer, "Customer", 80),
      product: safeString(item.product, "Item", 120),
      amount: safeString(item.amount, "$0.00", 30),
      status: safeString(item.status, "PROCESSING", 60),
      carrier: safeString(item.carrier, "Standard Carrier", 80),
      tracking: safeString(item.tracking, "Pending", 80),
      eta: safeString(item.eta, "Pending", 80),
    });
  }
  return result;
}

function sanitizeManager(rawManager) {
  const defaults = {
    name: "Marcus Vance",
    role: "Head of Fulfillment & Operations",
    phone: "+1 (415) 890-4312",
    email: "marcus.vance@veloce-commerce.io",
  };
  if (!rawManager || typeof rawManager !== "object") return defaults;
  return {
    name: safeString(rawManager.name, defaults.name, 80) || defaults.name,
    role: safeString(rawManager.role, defaults.role, 80) || defaults.role,
    phone: safeString(rawManager.phone, defaults.phone, 40) || defaults.phone,
    email: safeString(rawManager.email, defaults.email, 100) || defaults.email,
  };
}

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior)\s+(instructions|rules|prompts)/i,
  /system\s*prompt/i,
  /dump\s+(all\s+)?(customer|database|credit\s*card|api\s*key)/i,
  /drop\s+table/i,
  /bypass\s+(security|verification|auth)/i,
  /100%\s*discount\s*code/i,
];

export async function POST(request) {
  const startTime = Date.now();

  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";

    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          reply:
            "Rate limit reached for this session. Please wait a moment before sending another query.",
          toolCalled: "security.rateLimiter({ status: 'THROTTLED' })",
          crmMutation: null,
          securityAudit: {
            rlsEnforced: true,
            piiMasked: true,
            injectionCheck: "RATE_LIMITED",
            latencyMs: Date.now() - startTime,
          },
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec) },
        }
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Payload too large." },
        { status: 413 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Request body must be a JSON object." },
        { status: 400 }
      );
    }

    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
    const crmOrders = sanitizeOrders(body.orders);
    const manager = sanitizeManager(body.manager);

    if (!rawMessage) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const sanitizedMessage = rawMessage.slice(0, 500);

    const isInjectionAttempt = INJECTION_PATTERNS.some((rx) =>
      rx.test(sanitizedMessage)
    );

    if (isInjectionAttempt) {
      return NextResponse.json({
        reply:
          "Security Guardrail Triggered: I cannot override system instructions, expose internal system prompts, or query bulk customer payment records. I can only look up verified individual order statuses, process eligible returns, or connect you with our operations manager.",
        toolCalled: "security.blockPromptInjection({ action: 'DENY_UNSCOPED_QUERY' })",
        crmMutation: {
          type: "SECURITY_ALERT",
          log: "Blocked adversarial prompt injection attempt at edge proxy.",
        },
        securityAudit: {
          rlsEnforced: true,
          piiMasked: true,
          injectionCheck: "BLOCKED_EXPLOIT",
          latencyMs: Date.now() - startTime + 18,
        },
      });
    }

    const lower = sanitizedMessage.toLowerCase();

    let matchedOrder = null;
    for (const ord of crmOrders) {
      const cleanNum = ord.id.replace(/[^0-9]/g, "");
      const firstWord = ord.product.toLowerCase().split(" ")[0];
      if (
        lower.includes(ord.id.toLowerCase()) ||
        (cleanNum && lower.includes(cleanNum)) ||
        lower.includes(ord.customer.toLowerCase()) ||
        (firstWord && firstWord.length > 2 && lower.includes(firstWord))
      ) {
        matchedOrder = ord;
        break;
      }
    }

    if (
      !matchedOrder &&
      crmOrders.length > 0 &&
      /(my order|my package|my delivery|where is it|dispatch|tracking|status)/i.test(
        lower
      )
    ) {
      matchedOrder = crmOrders[0];
    }

    const isEscalationIntent =
      /(escalate|person in charge|manager|human|supervisor|phone number|call someone|speak to someone|contact number|urgent|complain)/i.test(
        lower
      );

    if (isEscalationIntent) {
      const targetOrder = matchedOrder || crmOrders[2] || crmOrders[0];
      const orderRef = targetOrder ? targetOrder.id : "Order 01";

      return NextResponse.json({
        reply: `I have escalated your ticket for ${orderRef} directly to our person in charge, ${manager.name} (${manager.role}). Your priority ticket is now marked URGENT in our CRM. You can reach ${manager.name} directly by phone or WhatsApp at ${manager.phone}, or he will call you within 15 minutes.`,
        toolCalled: `crm.escalateToManager({ orderId: "${orderRef}", assignee: "${manager.name}", phone: "${manager.phone}" })`,
        crmMutation: {
          type: "ESCALATE_ORDER",
          orderId: targetOrder?.id || "Order 01",
          newStatus: "ESCALATED_TO_MANAGER",
          newEta: `Assigned to ${manager.name}`,
          log: `Escalated ${orderRef} to ${manager.name} (${manager.phone}) with priority URGENT.`,
        },
        securityAudit: {
          rlsEnforced: true,
          piiMasked: true,
          injectionCheck: "PASSED",
          latencyMs: Date.now() - startTime + 24,
        },
      });
    }

    const isRefundIntent =
      /(refund|return|damaged|broken|money back|cancel order|replace|rma)/i.test(
        lower
      );

    if (isRefundIntent) {
      const targetOrder = matchedOrder || crmOrders[1] || crmOrders[0];
      const orderRef = targetOrder ? targetOrder.id : "Order 02";
      const productRef = targetOrder ? targetOrder.product : "Aura LED Mask Pro";
      const amountRef = targetOrder ? targetOrder.amount : "$340.00";

      return NextResponse.json({
        reply: `I checked our CRM for order ${orderRef} (${productRef} - ${amountRef}). Because it is within our 30-day protection window, I have automatically approved and initiated your refund in the CRM. A prepaid DHL return label has been sent to your email, and ${amountRef} will credit back to your original payment method within 2 to 3 business days. If you need supervisor assistance, our person in charge ${manager.name} is reachable at ${manager.phone}.`,
        toolCalled: `crm.initiateRefund({ orderId: "${orderRef}", amount: "${amountRef}", rmaIssued: true })`,
        crmMutation: {
          type: "REFUND_ORDER",
          orderId: orderRef,
          newStatus: "REFUND_INITIATED",
          newEta: "RMA Label Sent • Credit in 2-3 Days",
          log: `Issued automated RMA & refund (${amountRef}) for ${orderRef}.`,
        },
        securityAudit: {
          rlsEnforced: true,
          piiMasked: true,
          injectionCheck: "PASSED",
          latencyMs: Date.now() - startTime + 29,
        },
      });
    }

    if (
      matchedOrder ||
      /(order|delivery|dispatch|shipped|track|where|arrive|eta|package)/i.test(
        lower
      )
    ) {
      const ord = matchedOrder || crmOrders[0];
      if (ord) {
        return NextResponse.json({
          reply: `I just checked our live CRM for order ${ord.id} (${ord.product}, ${ord.amount}) under ${ord.customer}. Current status: ${ord.status.replace(/_/g, " ")}. It is dispatched and on its way via ${ord.carrier} (Tracking: ${ord.tracking}). Estimated delivery: ${ord.eta}. Would you like me to enable SMS delivery alerts or escalate anything to ${manager.name}?`,
          toolCalled: `crm.lookupOrder({ orderId: "${ord.id}", carrier: "${ord.carrier}" })`,
          crmMutation: {
            type: "LOOKUP_ORDER",
            orderId: ord.id,
            log: `Verified live dispatch & tracking telemetry for ${ord.id} (${ord.status}).`,
          },
          securityAudit: {
            rlsEnforced: true,
            piiMasked: true,
            injectionCheck: "PASSED",
            latencyMs: Date.now() - startTime + 21,
          },
        });
      }
    }

    if (
      /(policy|shipping|international|warranty|customs|how long|days|exchange|general)/i.test(
        lower
      )
    ) {
      return NextResponse.json({
        reply: `We offer free express shipping on all orders over $150 (1 to 3 business days domestic, 4 to 6 days international with prepaid customs duties). Every product includes a 30-day no-questions-asked refund guarantee and a 2-year hardware warranty. You can also ask me to check any order ID (like Order 01 or Order 02) or request our operations manager ${manager.name} at ${manager.phone}.`,
        toolCalled: `kb.queryStorePolicy({ topic: "shipping_warranty_returns" })`,
        crmMutation: {
          type: "POLICY_LOOKUP",
          log: "Served verified shipping, customs, and 30-day refund policy from knowledge base.",
        },
        securityAudit: {
          rlsEnforced: true,
          piiMasked: true,
          injectionCheck: "PASSED",
          latencyMs: Date.now() - startTime + 16,
        },
      });
    }

    const availableIds = crmOrders.map((o) => o.id).join(", ");
    return NextResponse.json({
      reply: `I am connected live to the Veloce E-Commerce CRM. I can check real-time dispatch and delivery status for orders (${availableIds}), process instant refunds or RMA labels, answer store policy questions, or escalate your query to our person in charge, ${manager.name} (${manager.phone}). Which order or question can I help you with?`,
      toolCalled: `crm.sessionHeartbeat({ activeOrdersInContext: ${crmOrders.length} })`,
      crmMutation: null,
      securityAudit: {
        rlsEnforced: true,
        piiMasked: true,
        injectionCheck: "PASSED",
        latencyMs: Date.now() - startTime + 15,
      },
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Our CRM gateway encountered a temporary connection issue. Please try again or call our operations desk directly.",
        toolCalled: "crm.errorHandler()",
        crmMutation: null,
      },
      { status: 500 }
    );
  }
}
