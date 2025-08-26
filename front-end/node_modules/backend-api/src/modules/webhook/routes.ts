import express, { Request, Response } from "express";
import { createLogger } from "../../utils/logger";

const router = express.Router();
const logger = createLogger('webhook-routes');

// Facebook / Messenger webhook verification
router.get("/", (req: Request, res: Response) => {
  const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN || "mySecretVerifyToken";

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  logger.info('Webhook verification attempt', { mode, token, challenge });

  if (mode && token && mode === "subscribe" && token === VERIFY_TOKEN) {
    logger.info("✅ Webhook verified successfully!");
    res.status(200).send(challenge);
  } else {
    logger.warn("❌ Webhook verification failed", { mode, token, expectedToken: VERIFY_TOKEN });
    res.sendStatus(403);
  }
});

// Handle webhook events (POST)
router.post("/", (req: Request, res: Response) => {
  // Parse raw body for webhook signature verification
  let body;
  try {
    if (req.body instanceof Buffer) {
      body = JSON.parse(req.body.toString());
    } else {
      body = req.body;
    }
  } catch (error) {
    logger.error("Failed to parse webhook body:", error);
    return res.status(400).send("Invalid JSON");
  }
  
  logger.info("📩 Webhook Event Received:", body);
  
  // التحقق من نوع الحدث
  const { object, entry } = body;
  
  if (object === 'instagram' && entry) {
    logger.info("📸 Instagram webhook event:", { entry });
    
    // معالجة أحداث Instagram
    entry.forEach((event: any) => {
      if (event.messaging) {
        event.messaging.forEach((message: any) => {
          logger.info("💬 Instagram message received:", message);
          // هنا يمكنك إضافة منطق معالجة الرسائل
        });
      }
      
      if (event.changes) {
        event.changes.forEach((change: any) => {
          logger.info("🔄 Instagram change detected:", change);
          // هنا يمكنك إضافة منطق معالجة التغييرات
        });
      }
    });
  } else if (object === 'page' && entry) {
    logger.info("📘 Facebook page webhook event:", { entry });
    
    // معالجة أحداث Facebook Page
    entry.forEach((event: any) => {
      if (event.messaging) {
        event.messaging.forEach((message: any) => {
          logger.info("💬 Facebook message received:", message);
          // هنا يمكنك إضافة منطق معالجة الرسائل
        });
      }
      
      if (event.changes) {
        event.changes.forEach((change: any) => {
          logger.info("🔄 Facebook change detected:", change);
          // هنا يمكنك إضافة منطق معالجة التغييرات
        });
      }
    });
  } else {
    logger.info("📋 Unknown webhook event type:", { object, entry });
  }

  res.status(200).send("EVENT_RECEIVED");
});

// Health check للـ webhook
router.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    message: "Webhook endpoint is active",
    timestamp: new Date().toISOString(),
    verifyToken: process.env.WEBHOOK_VERIFY_TOKEN ? "configured" : "using default"
  });
});

export default router;
