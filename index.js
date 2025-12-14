import Imap from "node-imap";
import { simpleParser } from "mailparser";
import sendEmailNotifications from "./emailProcessing.js";
import dotenv from "dotenv";
dotenv.config();

var imap = new Imap({
  user: process.env.EMAIL_USERNAME,
  password: process.env.EMAIL_APP_PASSWORD,
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  tls: true,
});

imap.once("ready", () => {
  imap.openBox("INBOX", true, (err, box) => {
    if (err) throw err;
    console.log("Listening for new emails...");

    // Event fires when new mail arrives
    imap.on("mail", (numNew) => {
      // Fetch the last message (the newest one) by sequence number
      const f = imap.seq.fetch(box.messages.total, { bodies: "" });

      f.on("message", (msg) => {
        msg.on("body", (stream) => {
          simpleParser(stream, (err, parsed) => {
            if (err) console.log(err);
            console.log(`\nNew Email: ${parsed.subject}`);
            console.log(`Body: ${parsed.text}`);
            if (parsed.text) {
              sendEmailNotifications(parsed.text);
            }
          });
        });
      });

      f.once("error", (err) => console.log("Fetch error:", err));
    });
  });
});

imap.once("error", function (err) {
  console.log(err);
});

imap.once("end", function () {
  console.log("Connection ended");
});

imap.connect();
