---
title: "Datenschutzerklärung für Passing By"
lang: de
layout: privacy
policy_root: /passingby/privacy/
---

# Datenschutzerklärung für Passing By

Kero Studio („wir“) betreibt die Android-App *Passing By* (App-ID <code>com.kero.passingby</code>, die „App“). Diese Erklärung erläutert, welche personenbezogenen Daten bei der Nutzung der App verarbeitet werden, zu welchen Zwecken dies geschieht und welche Möglichkeiten Sie dabei haben.

Diese deutsche Fassung beruht auf der [englischen Übersetzung](https://ywlee861009.github.io/policies/passingby/privacy/en/) der [koreanischen Datenschutzerklärung](https://ywlee861009.github.io/policies/passingby/privacy/ko/). Sie enthält ergänzende Informationen für Personen im Europäischen Wirtschaftsraum (EWR) und im Vereinigten Königreich (siehe [Abschnitt 12](#eea-uk)). Bei Abweichungen gilt die koreanische Fassung, sofern das Recht Ihres Landes nichts anderes vorschreibt.

- Veröffentlicht am 18. Oktober 2026
- Gültig ab 18. Oktober 2026

## Kurzüberblick

| Thema | Zusammenfassung |
|---|---|
| Registrierung | Keine. |
| Personenbezogene Daten, die wir direkt erhalten | Ihre E-Mail-Adresse und Ihre Nachricht, wenn Sie uns per E-Mail schreiben. Wir betreiben keine eigenen Server. |
| Nur auf Ihrem Gerät gespeichert | Reisetagebuch, App-Einstellungen und Liste freigeschalteter Strecken. |
| An Google übermittelt | Zahlungsinformationen beim Kauf einer Strecke (Google Play-Abrechnung), Sicherung der App-Daten bei aktivierter Gerätesicherung sowie Nutzungsstatistiken und Absturzberichte (Google Firebase). |
| Werbung | Keine. Die Werbe-ID wird ebenfalls nicht verwendet. |
| Nutzungsanalyse und Absturzberichte | Google Firebase Analytics und Crashlytics. In der App unter Einstellungen → Datenfreigabe deaktivierbar. |

<a id="data"></a>

## 1. Verarbeitete Daten und Zwecke

Die App fragt Ihren Namen, Ihre Telefonnummer, Ihren Standort, Ihre Kontakte oder Fotos weder ab noch erhebt sie diese Daten. Sie verwendet keine Werbe-ID.

| Zweck | Daten | Zeitpunkt | Verarbeitung durch |
|---|---|---|---|
| Tagebuch und Einstellungen speichern | Gewählte Strecke, Fahrtrichtung und Konzentrationsdauer, Reisetagebuch (Ankünfte, Konzentrationszeit, besuchte Bahnhöfe, abgeschlossene Strecken) sowie Ton-, Wetter- und Anzeigeeinstellungen | Bei Verwendung der App | Ausschließlich Ihr Gerät, ohne Übermittlung nach außen |
| Laufende Fahrt fortsetzen | Fahrtstatus und Anzahl der Gerätestarts, anhand derer die App einen Neustart feststellen kann | Während einer Fahrt | Ausschließlich Ihr Gerät, ohne Übermittlung nach außen |
| Kostenpflichtige Strecken kaufen und Käufe wiederherstellen | ID des gekauften Produkts (Strecke), Kaufstatus und Kauftoken | Beim Kauf einer Strecke oder bei Prüfung Ihrer Käufe durch die App | Google Play-Abrechnung (siehe [Abschnitt 5](#recipients)). Auf Ihrem Gerät speichert die App nur die IDs der freigeschalteten Strecken. |
| Käufe bestätigen und Erstattungen bearbeiten | Von Google Play bereitgestellte Bestelldaten wie Bestellnummer, erworbene Strecke, Preis, Kaufdatum sowie Zahlungs- und Erstattungsstatus | Nach einem Kauf | Google Play Console, auf die nur wir Zugriff haben |
| Ihre Fragen beantworten | E-Mail-Adresse, Nachricht und übermittelte Anhänge | Wenn Sie uns per E-Mail schreiben | Unser E-Mail-Konto (Gmail) |
| Die App verbessern und Fehler beheben (Nutzungsanalyse und Absturzberichte) | Ereignisse der App-Nutzung (Fahrt beginnen, pausieren, beenden, ankommen oder Pause machen, gewählte Strecke und Konzentrationsdauer, Streckenauswahl, Antippen des Kaufbuttons und Ergebniscode der Abrechnung, erteilte Benachrichtigungsberechtigungen sowie Sprach-, Ton- und Energiespareinstellungen), Fehlerdaten (Fehler und App-Zustand zum Zeitpunkt eines Absturzes oder Fehlers), Geräteinformationen (Modell, Betriebssystemversion, App-Version, Sprache sowie ungefähres Land oder Region) und von Firebase pro Installation erzeugte Kennungen (App-Instanz-ID und Firebase-Installations-ID) | Bei App-Nutzung und wenn ein Fehler auftritt | Google Firebase (siehe [Abschnitt 5](#recipients)) |

- Google Play erfasst und verarbeitet Ihre Kartennummer und sonstigen Zahlungsdaten direkt. Weder die App noch wir erhalten diese Daten.
- Bitte geben Sie in E-Mails keine amtlichen Identifikationsnummern, Zahlungsdaten oder sonstige Informationen an, die wir nicht benötigen.
- Nutzungsstatistiken und Absturzberichte werden ausschließlich verwendet, um Störungen und Fehlverhalten der App zu erkennen und zu beheben. Sie enthalten weder Ihren Namen noch Ihre Kontaktdaten. Das Gerät beendet die Übermittlung, wenn Sie unter Einstellungen → Datenfreigabe „Nutzungsdaten und Absturzberichte senden“ deaktivieren.

**Gerätesicherung.** Wenn Sie die Google-Sicherung in den Geräteeinstellungen aktiviert haben, nimmt Android die oben genannten lokalen Daten in die Sicherung Ihres Google-Kontos auf. Diese Daten können bei einer Neuinstallation der App oder einem Gerätewechsel wiederhergestellt werden. Google speichert die Sicherung in Ihrem Konto. Wir haben darauf keinen Zugriff.

<a id="permissions"></a>

## 2. App-Berechtigungen

| Berechtigung | Zweck | Folge einer Ablehnung |
|---|---|---|
| Benachrichtigungen (optional) | Verbleibende Fahrzeit anzeigen sowie über Ankunft und Pausenende benachrichtigen | Die App bleibt nutzbar. Bei ausgeschaltetem Bildschirm oder während der Nutzung einer anderen App erhalten Sie keine Ankunftsbenachrichtigung. |
| Vibration und Vordergrunddienst | Bei Ankunft vibrieren und den Timer auch bei ausgeschaltetem Bildschirm weiterlaufen lassen | Wird ohne Nachfrage gewährt. |
| Internet und Abrechnung | Eine Verbindung zur Google Play-Abrechnung herstellen und Nutzungsstatistiken sowie Absturzberichte senden | Wird ohne Nachfrage gewährt. |

Die Benachrichtigungsberechtigung lässt sich jederzeit in den Geräteeinstellungen unter Einstellungen → Apps → Passing By → Benachrichtigungen ändern.

<a id="retention"></a>

## 3. Speicherdauer

| Daten | Aufbewahrung |
|---|---|
| Daten auf Ihrem Gerät | Bis zur Deinstallation der App oder Löschung ihrer App-Daten. |
| Gerätesicherung | Nach den Sicherungsrichtlinien von Google in Ihrem Google-Konto gespeichert. **Sie kann nach der Deinstallation der App bestehen bleiben.** |
| Kaufaufzeichnungen | Aufbewahrung durch Google Play. Wir fertigen keine gesonderte Kopie an. Wenn eine gesetzliche Aufbewahrungspflicht für Transaktionsaufzeichnungen besteht, bewahren wir sie für die vorgeschriebene Dauer auf (nach koreanischem Recht 5 Jahre für Zahlungs- und Lieferaufzeichnungen und 3 Jahre für Aufzeichnungen zu Beschwerden und Streitfällen). |
| Support-E-Mails | Unverzügliche Löschung nach Bearbeitung der Anfrage. E-Mails zu Käufen oder Erstattungen bewahren wir zur Bearbeitung von Streitfällen 3 Jahre lang auf. |
| Nutzungsstatistiken | Aufzeichnungen auf Nutzer- und Ereignisebene werden nach 2 Monaten automatisch gelöscht. Es bleiben nur zusammengefasste Statistiken, die keine Rückschlüsse auf Ihre Person erlauben. |
| Absturzberichte | Automatische Löschung nach 90 Tagen. |

<a id="delete"></a>

## 4. Löschung der Daten

- Wir speichern Ihre personenbezogenen Daten nicht auf eigenen Servern.
- **Daten auf Ihrem Gerät.** Die Daten werden sofort gelöscht, wenn Sie die App deinstallieren oder ihre App-Daten in den Geräteeinstellungen löschen.
- **Gerätesicherung.** Sie können die Sicherung unter Einstellungen → Google → Sicherung ausschalten und gespeicherte Sicherungen in der Sicherungsverwaltung von Google Drive oder Google One löschen. Menübezeichnungen können je nach Gerät und Android-Version abweichen.
- **Kaufaufzeichnungen.** Aufbewahrung durch Google Play. Wir stellen die Verwendung dieser Aufzeichnungen nach Ablauf der Aufbewahrungsfrist ein.
- **Support-E-Mails.** Dauerhafte Löschung aus unserem Postfach nach Ablauf der Aufbewahrungsfrist.
- **Nutzungsstatistiken und Absturzberichte.** Firebase löscht sie nach Ablauf der Aufbewahrungsfrist automatisch. Wenn Sie „Nutzungsdaten und Absturzberichte senden“ deaktivieren, werden außerdem noch ausstehende Absturzberichte auf Ihrem Gerät gelöscht.

<a id="recipients"></a>

## 5. Weitergabe und Dienstleister

Wir verkaufen Ihre personenbezogenen Daten weder noch geben wir sie an Dritte weiter.

**Dienstleister**

| Anbieter | Leistung |
|---|---|
| Google LLC | Empfang und Speicherung von Support-E-Mails (Gmail) |
| Google LLC | Erhebung und Speicherung von Nutzungsstatistiken und Absturzberichten (Firebase Analytics und Firebase Crashlytics) |

**Daten, die Google direkt verarbeitet**

- **Google Play-Abrechnung.** Kostenpflichtige Strecken werden ausschließlich über das Abrechnungssystem von Google Play gekauft. Google verarbeitet Ihre Zahlungs- und Kaufdaten direkt entsprechend der [Google-Datenschutzerklärung](https://policies.google.com/privacy) und den [Google Play-Nutzungsbedingungen](https://play.google.com/about/play-terms/).
- **Gerätesicherung.** Dies ist ein Google-Dienst, den Sie auf Ihrem Gerät aktivieren und der der [Google-Datenschutzerklärung](https://policies.google.com/privacy) unterliegt.

<a id="transfers"></a>

## 6. Internationale Datenübermittlungen

Zur Bereitstellung der in Abschnitt 5 beschriebenen Dienste werden Ihre Daten in Länder außerhalb Ihres Landes übermittelt.

| | Support-E-Mails | Nutzungsstatistiken und Absturzberichte |
|---|---|---|
| Empfänger | Google LLC | Google LLC (Firebase) |
| Kontakt | Über die [Google-Datenschutzerklärung](https://policies.google.com/privacy) | Über die [Datenschutzinformationen zu Firebase](https://firebase.google.com/support/privacy) und die [Google-Datenschutzerklärung](https://policies.google.com/privacy) |
| Länder | USA und weitere Länder, in denen Google Rechenzentren betreibt | USA und weitere Länder, in denen Google Rechenzentren betreibt |
| Zeitpunkt und Art der Übermittlung | Übermittlung und Speicherung per E-Mail, wenn Sie uns schreiben | Übermittlung über eine verschlüsselte Verbindung (HTTPS) bei App-Nutzung und bei Fehlern |
| Daten | E-Mail-Adresse, Nachricht und übermittelte Anhänge | Daten zur Nutzungsanalyse und zu Absturzberichten aus [Abschnitt 1](#data) |
| Zweck | Beantwortung Ihrer Fragen und Unterstützung bei Käufen und Erstattungen | Verbesserung der App und Fehlerbehebung |
| Aufbewahrung | Wie in [Abschnitt 3](#retention) angegeben | Wie in [Abschnitt 3](#retention) angegeben |
| So verhindern Sie die Übermittlung | Sie können darauf verzichten, uns per E-Mail zu schreiben. | Deaktivieren Sie „Nutzungsdaten und Absturzberichte senden“ unter Einstellungen → Datenfreigabe in der App. |
| Folgen | Sie können uns nicht per E-Mail kontaktieren. Sie können die App weiterhin nutzen und Erstattungen auch über Google Play beantragen. | Keine Auswirkungen auf die Nutzung der App. |

Die Google Play-Abrechnung und die Gerätesicherung sind Dienste, die Sie direkt bei Google nutzen. Nach den Richtlinien von Google können die Daten außerhalb Ihres Landes verarbeitet werden. Google gibt an, internationale Übermittlungen durch rechtlich anerkannte Vorkehrungen wie die Standardvertragsklauseln der Europäischen Kommission zu schützen.

<a id="ads"></a>

## 7. Werbung und Nutzungsanalyse

- Die App enthält keine Werbung und verwendet weder die Werbe-ID noch die Geräte-ID (SSAID). Sie erfasst keine Verhaltensdaten für personalisierte Werbung.
- Zur Fehlerbehebung und Verbesserung der App werden Google Firebase Analytics (Nutzungsanalyse) und Firebase Crashlytics (Absturzberichte) verwendet. Die übermittelten Daten sind in [Abschnitt 1](#data) aufgeführt. Sie sind mit keinem Werbedienst verknüpft.
- Deaktivieren Sie „Nutzungsdaten und Absturzberichte senden“ unter Einstellungen → Datenfreigabe, um die Übermittlung von diesem Gerät zu beenden.
- Die App verwendet keine Web-Cookies.

<a id="security"></a>

## 8. Sicherheit

- **Datenminimierung.** Die Nutzung erfordert kein Konto. Wir betreiben keine eigenen Server und verarbeiten nur die für die App benötigten Daten. Nutzungsstatistiken und Absturzberichte enthalten weder Ihren Namen noch Ihre Kontaktdaten.
- **Transportverschlüsselung.** Nutzungsstatistiken und Absturzberichte werden ausschließlich über verschlüsselte Verbindungen (HTTPS) übermittelt.
- **Lokale Speicherung.** Das Tagebuch und Ihre Einstellungen liegen im privaten Speicherbereich der App, der für andere Apps unzugänglich ist.
- **Getrennte Zahlungsabwicklung.** Zahlungen laufen ausschließlich über die Google Play-Abrechnung. Weder die App noch wir können auf Ihre Zahlungsdaten zugreifen.
- **Zugriffskontrolle.** Nur wir haben Zugriff auf die Play Console (Bestelldaten), die Firebase-Konsole (Nutzungsstatistiken und Absturzberichte) und unser Support-Postfach.

<a id="rights"></a>

## 9. Ihre Rechte

- Sie können jederzeit Auskunft über Ihre personenbezogenen Daten sowie deren Berichtigung, Löschung oder die Einstellung ihrer Verarbeitung verlangen. Eltern oder gesetzliche Vertretungen können diese Rechte für ein Kind geltend machen.
- Schreiben Sie uns per E-Mail ([Abschnitt 11](#contact)). Wir antworten ohne unangemessene Verzögerung.
- Die von uns aufbewahrten Informationen beschränken sich auf Support-E-Mails, Bestelldaten in der Play Console sowie Nutzungsstatistiken und Absturzberichte in der Firebase-Konsole. Bei von Google gespeicherten Daten erläutern wir Ihnen, wie Sie diese selbst löschen können, und unterstützen Sie dabei.
- Sie können App-Daten und Gerätesicherungen löschen ([Abschnitt 4](#delete)), Benachrichtigungen ausschalten ([Abschnitt 2](#permissions)), Nutzungsstatistiken und Absturzberichte deaktivieren (in der App unter Einstellungen → Datenfreigabe), Käufe wiederherstellen (in der App unter Einstellungen → Käufe wiederherstellen) und die App deinstallieren.

<a id="children"></a>

## 10. Kinder

Die App überprüft Ihr Alter nicht. Wir erheben nicht wissentlich personenbezogene Daten von Kindern unter 14 Jahren (in den USA unter 13 Jahren). Wenn wir erfahren, dass personenbezogene Daten eines Kindes verarbeitet wurden, unterstützen wir die Löschung auf Antrag eines Elternteils oder der gesetzlichen Vertretung.

<a id="contact"></a>

## 11. Kontakt

Bei Fragen, Beschwerden oder Anträgen zu Ihren personenbezogenen Daten erreichen Sie uns hier:

| | |
|---|---|
| Ansprechperson für Datenschutz | Betreiber von Kero Studio |
| E-Mail | [ywlee861009@gmail.com](mailto:ywlee861009@gmail.com) |

Personen in Korea können sich auch an die Schlichtungskommission für Streitigkeiten über personenbezogene Daten (1833-6972, [www.kopico.go.kr](https://www.kopico.go.kr)) oder die Meldestelle für Datenschutzverletzungen (118, [privacy.kisa.or.kr](https://privacy.kisa.or.kr)) wenden.

<a id="eea-uk"></a>

## 12. Ergänzende Informationen für Personen im EWR und im Vereinigten Königreich

**Verantwortlicher:** Kero Studio, [ywlee861009@gmail.com](mailto:ywlee861009@gmail.com).

**Rechtsgrundlagen**

| Verarbeitung | Rechtsgrundlage (DSGVO / UK GDPR) |
|---|---|
| Speichern Ihres Tagebuchs, Ihrer Einstellungen und Ihrer Fahrt auf dem Gerät | Vertragserfüllung durch Bereitstellung der von Ihnen gewählten App (Art. 6 Abs. 1 Buchst. b) |
| Kauf und Wiederherstellung kostenpflichtiger Strecken | Vertragserfüllung (Art. 6 Abs. 1 Buchst. b) |
| Aufbewahrung von Transaktionsaufzeichnungen | Erfüllung einer rechtlichen Verpflichtung (Art. 6 Abs. 1 Buchst. c) |
| Beantwortung Ihrer Fragen | Vertragserfüllung oder unser berechtigtes Interesse an der Beantwortung Ihrer Anfrage (Art. 6 Abs. 1 Buchst. b und f) |
| Nutzungsanalyse und Absturzberichte | Unser berechtigtes Interesse, die App stabil zu halten und Fehler zu beheben (Art. 6 Abs. 1 Buchst. f). Sie können jederzeit widersprechen, indem Sie die Funktion in den App-Einstellungen deaktivieren. |

**Weitere Rechte**

- Sie können auch die Übertragbarkeit Ihrer Daten verlangen und der Verarbeitung aufgrund berechtigter Interessen widersprechen.
- Sie haben das Recht, bei der Datenschutzaufsichtsbehörde in dem Land, in dem Sie leben oder arbeiten, Beschwerde einzulegen.

**Weitere Informationen**

- Die Bereitstellung personenbezogener Daten ist weder gesetzlich noch vertraglich vorgeschrieben. Sie können die kostenlosen Strecken der App ohne Kauf und ohne Kontaktaufnahme nutzen.
- Es gibt keine Sie betreffenden Entscheidungen, die ausschließlich auf automatisierter Verarbeitung beruhen und rechtliche oder ähnlich erhebliche Auswirkungen haben.

## 13. Änderungen dieser Datenschutzerklärung

Änderungen geben wir vor ihrem Inkrafttreten auf dieser Seite bekannt und führen sie unten auf.

| Gültig ab | Änderung |
|---|---|
| 17. Oktober 2026 | Erste Datenschutzerklärung, veröffentlicht auf Koreanisch und Englisch. |
| 18. Oktober 2026 | Nutzungsanalyse und Absturzberichte (Google Firebase) hinzugefügt. Kurzüberblick und Abschnitte 1 bis 9 sowie 12 aktualisiert. |
