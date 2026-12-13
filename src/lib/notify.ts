import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

export type Notification = { to: string; subject: string; body: string };

/**
 * Trimiterea notificărilor, în spatele unei interfețe.
 *
 * Deocamdată nu pleacă e-mailuri reale: nu există cont la un furnizor și nici
 * cheie configurată. Adaptorul de mai jos scrie în consolă și în
 * `.data/emails.log`, ca demo-ul să arate exact ce s-ar fi trimis.
 *
 * Pentru trimitere reală: scrieți un obiect cu aceeași formă (de exemplu
 * peste Resend sau SendGrid), citiți cheia din variabilele de mediu și
 * schimbați `notifier` de jos. Nimic altceva nu se modifică.
 */
export interface Notifier {
  send(messages: Notification[]): Promise<void>;
}

const LOG = path.join(process.cwd(), ".data", "emails.log");

export const logNotifier: Notifier = {
  async send(messages) {
    for (const m of messages) {
      const line = `\n=== ${new Date().toISOString()} → ${m.to}\n${m.subject}\n${"-".repeat(50)}\n${m.body}\n`;
      console.log("[notificare]", m.to, "·", m.subject);
      try {
        await mkdir(path.dirname(LOG), { recursive: true });
        await appendFile(LOG, line, "utf8");
      } catch {
        // fără disc scriptibil rămâne doar consola
      }
    }
  },
};

export const notifier: Notifier = logNotifier;
