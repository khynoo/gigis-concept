import { NextRequest, NextResponse } from "next/server";
import { sendEmail, inquiryAutoReplyHtml, ownerNotificationHtml, consultationConfirmationHtml, reviewRequestHtml } from "@/lib/email";
import { requireAdmin } from "@/lib/require-admin";

export async function POST(request: NextRequest) {
  try {
    const { type, data } = await request.json();

    switch (type) {
      case "inquiry_auto_reply": {
        const result = await sendEmail({
          to: data.email,
          subject: "Thank you for your inquiry — Gigi's Concept",
          html: inquiryAutoReplyHtml(data.firstName),
        });
        return NextResponse.json(result);
      }

      case "owner_notification": {
        const ownerEmail = process.env.EMAIL_REPLY_TO || "hello@gigisconceptstudio.com";
        const who =
          data.Name ||
          [data.firstName, data.lastName].filter(Boolean).join(" ") ||
          "a new client";
        const result = await sendEmail({
          to: ownerEmail,
          subject: `New Inquiry from ${who}`,
          html: ownerNotificationHtml(data),
        });
        return NextResponse.json(result);
      }

      case "consultation_confirmation": {
        const result = await sendEmail({
          to: data.clientEmail,
          subject: "Your consultation is confirmed — Gigi's Concept",
          html: consultationConfirmationHtml(data.clientName, data.date, data.startTime, data.type),
        });
        return NextResponse.json(result);
      }

      case "review_request": {
        // Only the admin sends review requests; the public forms never use this.
        const denied = await requireAdmin(request);
        if (denied) return denied;
        const result = await sendEmail({
          to: data.email,
          subject: "How was your experience? — Gigi's Concept",
          html: reviewRequestHtml(data.name),
        });
        return NextResponse.json(result);
      }

      default:
        return NextResponse.json({ error: "Unknown email type" }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
