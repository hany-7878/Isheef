type Lang = "en" | "om" | "am";

export type UssdContacts = { helpline: string; emergency: string };

export type UssdResult = {
  reply: string;
  /** Set only when the person explicitly agreed to a call back */
  callbackRequest?: { lang: Lang };
};

const LANGUAGE_CHOICES: Record<string, Lang> = { "1": "en", "2": "om", "3": "am" };

// First screen is Latin-only on purpose, so every handset can show it
const LANGUAGE_MENU = "CON ISHEEF\n1 English\n2 Afaan Oromo\n3 Amharic";

const messages: Record<Lang, Record<string, string>> = {
  en: {
    menu: "CON ISHEEF\n1 Get support\n2 Know your rights\n3 Ask for a call back\n4 Emergency",
    support: "END Support line: {helpline}. You are not alone.",
    rights: "END You have the right to safety and support. Call {helpline} to learn more.",
    callbackAsk: "CON A trained person will call you back on this number. Is it safe to call now?\n1 Yes\n2 No",
    callbackYes: "END Thank you. We will call you soon.",
    callbackNo: "END No problem. Dial again any time you are ready.",
    emergency: "END If you are in danger now, call {emergency}.",
    invalid: "END Invalid choice. Please try again.",
  },
  om: {
    menu: "CON ISHEEF\n1 Deeggarsa argadhu\n2 Mirga kee beeki\n3 Bilbilaan na barbaadaa\n4 Hatattamaa",
    support: "END Lakkoofsa deeggarsaa: {helpline}. Kophaa kee miti.",
    rights: "END Nageenyaa fi deeggarsa argachuuf mirga qabda. Dabalataaf {helpline} bilbili.",
    callbackAsk: "CON Nama leenjii qabu bilbilaan si qunnama. Amma bilbiluuf nageenya dha?\n1 Eeyyee\n2 Lakki",
    callbackYes: "END Galatoomi. Dhiyeenyatti si bilbilla.",
    callbackNo: "END Rakkoo hin qabu. Yeroo qophooftu deebi'ii bilbili.",
    emergency: "END Yoo amma balaa keessa jirta ta'e {emergency} bilbili.",
    invalid: "END Filannoon dogoggora. Irra deebi'ii yaali.",
  },
  am: {
    menu: "CON ISHEEF\n1 ድጋፍ\n2 መብትሽን እወቂ\n3 ደውሉልኝ\n4 አስቸኳይ",
    support: "END የድጋፍ መስመር፦ {helpline}። ብቻሽን አይደለሽም።",
    rights: "END ደህንነት እና ድጋፍ የማግኘት መብት አለሽ። ለበለጠ {helpline} ደውይ።",
    callbackAsk: "CON ባለሙያ በዚህ ቁጥር ይደውልልሻል። አሁን መደወል ደህና ነው?\n1 አዎ\n2 አይ",
    callbackYes: "END አመሰግናለሁ። በቅርቡ እንደውላለን።",
    callbackNo: "END ችግር የለም። ሲፈልጊ እንደገና ደውዪ።",
    emergency: "END አሁን አደጋ ላይ ከሆንሽ ወደ {emergency} ደውይ።",
    invalid: "END የተሳሳተ ምርጫ። እንደገና ሞክሪ።",
  },
};

export function buildUssdResponse(
  text: string,
  contacts: UssdContacts
): UssdResult {
  const fill = (s: string) =>
    s
      .replace("{helpline}", contacts.helpline)
      .replace("{emergency}", contacts.emergency);

  // Stateless: the full path is sent each time, e.g. "2*3*1"
  const parts = text === "" ? [] : text.split("*");

  if (parts.length === 0) return { reply: LANGUAGE_MENU };

  const lang = LANGUAGE_CHOICES[parts[0]];
  if (!lang) return { reply: fill(messages.en.invalid) };

  const m = messages[lang];

  if (parts.length === 1) return { reply: fill(m.menu) };

  switch (parts[1]) {
    case "1":
      return { reply: fill(m.support) };
    case "2":
      return { reply: fill(m.rights) };
    case "4":
      return { reply: fill(m.emergency) };
    case "3": {
      if (parts.length === 2) return { reply: fill(m.callbackAsk) };
      if (parts[2] === "1") {
        return { reply: fill(m.callbackYes), callbackRequest: { lang } };
      }
      return { reply: fill(m.callbackNo) };
    }
    default:
      return { reply: fill(m.invalid) };
  }
}