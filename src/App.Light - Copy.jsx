import { useState, useRef, useEffect } from "react";

// ==================== ALL COLORS ====================
const RED = "#a13a2c";
const REDL = "rgba(161,58,44,0.08)";
const GOLD = "#96731f";
const GOLDL = "rgba(150,115,31,0.12)";
const GREEN = "#1f7a45";
const GREENL = "rgba(31,122,69,0.10)";
const ORANGE = "#a8501a";
const ORANGEL = "rgba(168,80,26,0.10)";

const TABS = [
  { id: "overview", label: "Overview", icon: "⚖" },
  { id: "script", label: "Hearing Script", icon: "📋" },
  { id: "law", label: "Legal Framework", icon: "§" },
  { id: "defense", label: "Defense & Rebuttal", icon: "⚔" },
  { id: "scenarios", label: "Judge Scenarios", icon: "⚡" },
  { id: "coach", label: "Coach Me", icon: "🎯" },
];

// ==================== YOUR DATA ARRAYS ====================
const SCRIPT_STEPS=[
  {step:"Before You Enter",time:"7:45 AM — Arrive Early",content:`Arrive at 700 Civic Center Drive West, Santa Ana, CA 92701 by 7:45 AM. Bring three sets of your papers (one for the judge, one for County Counsel if they appear, one for yourself).

Check in with the clerk and confirm you are on the ex parte calendar for 8:30 AM. Say: "I am Alan Achterberg, the pro se Petitioner on the ex parte TRO application." Ask the clerk which department you are in and whether County Counsel has appeared or called in.

Organize your papers in this order at counsel table:
- Tab 1: Ex Parte Application and Notice Conformance documentation
- Tab 2: Verified Petition for Writ of Mandate (your substantive filing)
- Tab 3: Memorandum of Points and Authorities
- Tab 4: Exhibit B — Chronological Matrix (50 requests)
- Tab 5: Exhibit A and A-1 — HMIS Privacy Notice and Client Consent Form
- Tab 6: Exhibit D — Notice of Claim (received May 15, 2026)
- Tab 7: Exhibit E — June 4, 2026 transition announcement
- Tab 8: Exhibit F — Lundy email chain (County claiming non-receipt)

Have Exhibit E (June 4 announcement) and Exhibit B (Chronological Matrix) immediately accessible — those are your two anchor documents.`},
  {step:"Opening Identification",time:"When called — first 30 seconds",content:`Stand when your case is called. Approach the counsel table on the right side facing the judge — that is traditionally Petitioner's side. Do not sit until the judge invites you to.

Say:

"Good morning, Your Honor. My name is Alan Achterberg. I am the Petitioner appearing pro se. I am here on an emergency ex parte application for a Temporary Restraining Order and Order to Show Cause, filed in connection with my Verified Petition for Writ of Mandate."

If County Counsel is present, say:

"I note for the record that counsel for Respondent County of Orange is present. I provided advance written notice by certified mail to Chief County Counsel Leon J. Page, which postal records reflect was delivered on June 12, 2026, at approximately 9:51 a.m. Electronic notice was provided on June 15, 2026."

If County Counsel is NOT present, say:

"I note for the record that no counsel for Respondents has appeared. Notice was provided by certified mail delivered June 12, 2026 at 9:51 a.m. and by electronic notice on June 15, 2026, pursuant to California Rules of Court, rules 3.1203 and 3.1204."

Wait for the judge's direction before continuing.`},
  {step:"State the Emergency",time:"First 90 seconds — most important moment",content:`This is your window. Speak slowly. Make every sentence land.

"Your Honor, the emergency is specific and time-critical.

Orange County announced on June 4, 2026, that its current CES data administration contracts with Orange County United Way and Friendship Shelter will terminate on June 30, 2026 — fourteen days from today. After that date, the Office of Care Coordination will assume interim control, and PATH Orange County will begin onboarding as the new database administrator.

I have spent eighteen months making over fifty documented requests for my HMIS records and system audit logs. The County has offered a rolling production with a July 6 completion date — which falls entirely after the June 30 contract termination.

System-generated audit logs — the machine records showing which agency accounts accessed my confidential file, when, and for what purpose — are unique electronic records that cannot be reconstructed once overwritten or destroyed during a vendor migration.

I am not asking this Court to halt County operations. I am asking for a narrow order requiring Respondents to preserve my data and implement a litigation hold during the transition, so that any eventual production comes from a forensically intact database.

The proposed July 6 production date, on its own, does not protect that integrity."`},
  {step:"Argue the TRO — Four Elements",time:"2–3 minutes. Do not skip any element.",content:`Address each CCP § 527 element by name. Judges expect this structure.

"Your Honor, I meet each of the four requirements for a temporary restraining order under Code of Civil Procedure sections 526 and 527.

FIRST — LIKELIHOOD OF SUCCESS ON THE MERITS. The OC HMIS Privacy Notice, attached as Exhibit A, guarantees clients their records within five business days of a written request. Health and Safety Code section 123110 requires inspection within five working days and copies within fifteen days. Both use mandatory language. I have been making written requests since September 2024. The most recent certified mail wave was May 10 through 12, signed for by the County between May 13 and 15. No compliant response was received. I am highly likely to succeed on the underlying writ.

SECOND — IRREPARABLE HARM. System-generated backend audit logs are unique. Once a vendor's servers are migrated or decommissioned, those logs cannot be reconstructed from any other source. California courts recognize in Cedars-Sinai Medical Center v. Superior Court that courts have inherent power to prevent spoliation of unique electronic evidence. No money damages can replace a record that no longer exists. That is irreparable harm as a matter of law.

THIRD — BALANCE OF HARMS. I am asking only for a preservation order: do not delete, do not overwrite, do not destroy. This costs the County nothing. It does not stop any operations or delay the migration. The harm to me from losing this evidence is total and permanent. The harm to the County from a preservation order is zero.

FOURTH — PUBLIC INTEREST. The public interest is served, not harmed, by requiring a public agency to comply with its own published privacy policy and with California health records law. Federal HUD CoC regulations mandate data integrity and client access rights. Compliance with those mandates is the public interest."`},
  {step:"Connect to the Writ Petition",time:"60 seconds",content:`"Your Honor, the TRO is filed in direct connection with my Verified Petition for Writ of Mandate under Code of Civil Procedure section 1085.

The writ petition seeks to compel Respondents to perform their ministerial duties: produce my complete HMIS records, audit logs, grievance files, and outreach records. The ministerial duty arises from the mandatory language in the HMIS Privacy Notice and Health and Safety Code section 123110, both of which use 'shall' with specific time limits — removing any discretion.

Code of Civil Procedure section 527 expressly authorizes injunctive relief where the opposing party is doing or threatening to do an act — here, proceeding with a vendor migration — that would render the Court's eventual judgment on the writ ineffectual by permanently destroying the evidentiary foundation.

Without this TRO, the writ petition becomes moot on July 1, 2026."`},
  {step:"Make the Specific Ask",time:"30–45 seconds — be precise",content:`"Your Honor, I am requesting that this Court issue a Temporary Restraining Order directing Respondents and their agents, officers, and successors — expressly including PATH Orange County as an incoming administrator — to do the following:

One: Preserve and refrain from deleting, overwriting, migrating, archiving, or destroying any HMIS and CES records associated with Petitioner, including system-generated audit logs, access and query metadata, backups, and archives, pending further order of this Court.

Two: Implement a litigation hold across all transitioning networks covering these records.

Three: Ensure that any data migration occurring on or after July 1, 2026 maintains the forensic integrity of the audit logs in their pre-migration state.

And I ask this Court to issue an Order to Show Cause why a Preliminary Injunction should not issue, returnable at the earliest available date — and if possible, before June 30, 2026, given the hard contract termination on that date."`},
  {step:"Handle Questions from the Bench",time:"As long as the judge takes",content:`Listen fully before answering. Do not interrupt the judge. Take a breath. If you do not know an answer, say: "Your Honor, I don't have that information immediately available but I can provide it in a supplemental declaration within 24 hours."

COMMON QUESTIONS:

Q: "Why did you wait until now to file?"
A: "Your Honor, the triggering event was the County's own June 4, 2026 announcement of the vendor transition with a June 30 deadline. I filed this action nine days later. Before June 4, there was no announced imminent data destruction deadline. Prior to that announcement, I was continuously escalating through administrative channels — a comprehensive compliance grievance in January 2026, a multi-agency certified mail wave in May 2026. There was no laches because the emergency did not exist until the County created it with the June 4 announcement."

Q: "Can't you get this through discovery?"
A: "Your Honor, discovery can only work on data that still exists. Once the audit logs are overwritten during the migration, no discovery mechanism can reconstruct them. I need a preservation order now precisely so that discovery will be meaningful later. The TRO is the precondition to effective discovery."

Q: "What specifically are these audit logs?"
A: "Your Honor, system-generated audit logs are the backend records automatically created whenever any user account accesses, views, searches, or modifies a client's database record. They capture the username, the associated agency, the exact timestamp, and the nature of each access — view, query, or edit. They are not part of the clinical printout. They live in the vendor's backend system and are exactly what is most vulnerable in a vendor-to-vendor migration, because they don't automatically transfer to a new platform."

Q: "What harm is there to the County in issuing this order?"
A: "Your Honor, none. A preservation order is a do-not-delete instruction. I am not asking the County to stop operations, halt the migration, or produce anything today. I am asking them to flip the litigation hold switch. That is all. The County is already required by federal CoC regulations to retain HMIS data for seven years. I am asking this Court to make that existing obligation explicitly enforceable during the transition."

Q: "You left Orange County — why do you still have standing?"
A: "Your Honor, my right to these records vested when I enrolled in Orange County's HMIS system on October 9, 2023. The HMIS Privacy Notice does not contain any geographic limitation. The records are still in Orange County's database. I submitted formal requests in May 2026, which the County signed for on May 13 through 15. My standing is based on the legal right to my own records, not my current address."` },
  {step:"Closing Statement",time:"30 seconds if offered",content:`If the judge says "anything else?" — use this:

"Your Honor, I want to place one additional fact in the record. When Respondents produced 222 pages of my clinical records, those records contained redactions of my own statements to clinicians about my domestic violence history and PTSD diagnosis. After I challenged those redactions specifically, OCHCA issued a revised version restoring those entries. That selective un-redaction proves that the original redactions were not legally required to protect third-party privacy. They were used to suppress my own disclosures.

The audit logs I am seeking will reveal who accessed my records — including those disclosures — and when and from what agency. That is the evidence most at risk in this transition. Once lost, it is gone permanently.

I respectfully ask this Court to act before June 30.

Thank you, Your Honor."`},
];

const DEFENSE=[
  {arg:"Petitioner left OC in February 2025 — no standing",
   rebuttal:`Standing is based on the legal right to records, not physical presence. Petitioner enrolled in OC's HMIS/CES on October 9, 2023. His records continue to reside in Orange County's database. Rights under the HMIS Privacy Notice and H&S § 123110 vest at enrollment and continue as long as the records exist. Petitioner maintained documented interactions through September 2025 and submitted formal records requests as recently as May 10–12, 2026, which the County signed for on May 13–15. The violations occurred while Petitioner was enrolled. The records are OC's responsibility. The location of the requesting party is irrelevant to the ministerial duty to produce.`,
   script:`"Your Honor, my right to these records vested when I enrolled on October 9, 2023. The HMIS Privacy Notice does not say that access rights expire when a client relocates. The records are still in the County's database. The County acknowledged receipt of my formal requests on May 13 through 15, 2026. Standing exists because the right is statutory and I am the data subject."`},
  {arg:"We offered a rolling production through July 6 — no emergency",
   rebuttal:`The July 6 production date falls entirely after the June 30 CES contract termination. Any production after June 30 originates from a data environment that has already been transitioned. More critically, the County's offered production does not include the HMIS audit logs — the machine-generated records of who accessed Petitioner's file, when, and for what purpose. Those logs are precisely what is most vulnerable in a vendor-to-vendor migration. A promise to eventually produce records from an already-migrated database does not preserve the pre-migration forensic integrity of the audit trail.`,
   script:`"Your Honor, the County's July 6 production date arrives after the June 30 contract termination. We don't know what the data environment will look like on July 6 — whether audit logs have been overwritten, archived, or broken during the migration. The issue is not whether the County will eventually produce something. The issue is whether what it produces will be forensically intact. The TRO asks for preservation before that transition occurs."`},
  {arg:"Data will be preserved — PATH will maintain the records",
   rebuttal:`No evidence supports this. PATH is not yet subject to any court order or binding obligation to maintain historical audit logs from the prior system. HMIS audit logs — user access logs, query logs, modification metadata — live in the current vendor's backend and are precisely the records most vulnerable in a vendor transition, because they do not automatically port to a new platform. The County's June 4 announcement describes the transition in general terms but provides no specifics about audit log retention. If this were true and documented, the County could produce that evidence at the OSC hearing.`,
   script:`"Your Honor, the County says PATH will maintain records. I have no written evidence of that commitment, and PATH has made no sworn or written statement to this Court. The HMIS 7-year retention requirement binds the CoC Lead Agency — the County — not automatically a new vendor. I am asking this Court to make that obligation explicit and enforceable during the handover period."`},
  {arg:"Petitioner hasn't exhausted administrative remedies",
   rebuttal:`Fifty documented requests, grievances, and escalations over 18 months IS exhaustion. An OCHCA QMS clerk explicitly admitted in January 2025 that the agency's job was to 'make the complaints go away' — a sworn admission that the administrative process is designed to fail petitioners. California courts excuse exhaustion when: (1) the remedy is inadequate; (2) resort to it would be futile; or (3) the respondent has made clear it will not comply. All three conditions are present. Petitioner's compliance ticket from November 2024 (OC United Way Ticket #HFI00032897) has sat unresolved for over a year.`,
   script:`"Your Honor, Exhibit B documents 50 independent requests, grievances, and escalations over 18 months. An OCHCA clerk told me in January 2025, and I can so attest, that their job was to 'make the complaints go away.' That is the legal definition of a futile administrative process. California excuses exhaustion where resort to administrative remedies would be futile. It is futile here — documented by the agency's own admission."`},
  {arg:"Records access is discretionary — no ministerial duty",
   rebuttal:`The HMIS Privacy Notice says client records 'are to be provided to you within five (5) business days.' Health and Safety Code § 123110 says health care providers 'shall permit inspection within five working days.' Both use mandatory language with specific deadlines. A ministerial duty is one that is positively imposed by law with such certainty that the person charged has no legal discretion to refuse. Mandatory deadlines with no residual judgment = textbook ministerial duty. Discretion would mean the County could simply choose never to respond — which cannot be the law.`,
   script:`"Your Honor, the HMIS Privacy Notice uses the mandatory phrase: 'is to be provided within five business days.' Health and Safety Code 123110 says 'shall permit inspection.' There is no discretion within those timeframes. The County cannot withhold beyond the statutory deadline without citing a specific statutory exception — which it has never done in 18 months. That is a ministerial duty."`},
  {arg:"Laches — Petitioner delayed too long to file",
   rebuttal:`Laches requires unreasonable delay AND prejudice to the opposing party. Petitioner did not delay — he escalated continuously: January 2026 comprehensive compliance grievance, May 10–12 multi-agency certified mail wave, May 22 follow-up email with HUD field representative copied. The triggering emergency — the June 4, 2026 announcement of the vendor transition with a hard June 30 deadline — occurred only 9 days before this filing. Any prejudice to the County is self-inflicted: 18 months of stonewalling is not prejudice, it is causation.`,
   script:`"Your Honor, this emergency was triggered by the County's own June 4 announcement of a hard June 30 data cutover. I filed this action nine days later. Before June 4, there was no imminent data destruction deadline. Prior to that, I was escalating continuously through administrative channels. There is no laches because I filed within days of the emergency arising."`},
  {arg:"Phone ID verification was reasonable",
   rebuttal:`Petitioner offered in writing on May 22 to assume all email delivery risks to receive his records electronically. The United Way manager on May 27 stated that the Office of Compliance 'does not use email' — with no written legal basis cited. Petitioner provided a color copy of his photo ID in that same email. Creating undocumented oral-only protocols to obstruct written statutory requests is itself evidence of bad faith. The 5-day and 15-day statutory deadlines do not pause while the agency invents new procedural hurdles with no written basis.`,
   script:`"Your Honor, on May 22 I offered in writing to assume email delivery risks to receive my records electronically. On May 27 the County called and stated the compliance office 'does not use email' — no legal basis cited. I provided my ID in writing the same day. The statutory deadlines do not stop running while the County invents unwritten identity protocols. This is obstruction, not due diligence."`},
  {arg:"No irreparable harm — money damages would suffice",
   rebuttal:`System-generated backend audit logs and access metadata are unique and unreconstructable. Once a vendor's backend server is migrated, overwritten, or decommissioned, the precise user-access records — who queried Petitioner's file, when, from which agency, for what purpose — cannot be recreated from any other source. Money damages cannot purchase records that no longer exist. The spoliation doctrine under Cedars-Sinai Medical Center v. Superior Court recognizes this as irreparable harm as a matter of law. For a PTSD patient whose trauma disclosures were already weaponized through unauthorized disclosure, loss of the evidentiary trail of that disclosure is not compensable in money.`,
   script:`"Your Honor, the audit logs showing who accessed my records are unique. Once the servers are migrated or decommissioned, those logs cannot be reconstructed from any other source. California's spoliation doctrine, articulated in Cedars-Sinai Medical Center v. Superior Court, recognizes that courts have inherent power to prevent destruction of unique evidence. No amount of money can replace a record that no longer exists. Irreparable harm exists as a matter of law where the evidence is unreconstructable."`},
];

const LAW_SECTIONS=[
  {title:"Writ of Mandate — CCP § 1085",color:GOLD,items:[
    {label:"Element 1: Clear, Present Ministerial Duty",text:"HMIS Privacy Notice (Exhibit A): records 'are to be provided to you within five (5) business days.' H&S § 123110: health care providers 'shall permit inspection within five working days' and 'shall ensure copies are transmitted within fifteen days.' Mandatory language with specific deadlines = ministerial duty. No discretion to withhold without citing a specific statutory exception — which Respondents have never done in 18 months."},
    {label:"Element 2: Petitioner's Correlative Right",text:"Petitioner enrolled in OC HMIS October 9, 2023. Client Consent Form (Exhibit A-1) explicitly enumerates access rights including 'a copy of your HMIS record.' H&S § 123110 creates a patient's statutory right to inspect and copy records. HIPAA § 164.524 creates a right of access to PHI. CMIA (Civ. Code § 56 et seq.) creates confidentiality and access rights. These are not discretionary — they are guaranteed by law and by the County's own published policy."},
    {label:"Element 3: No Adequate Remedy at Law",text:"Once audit logs are destroyed, no legal remedy can reconstruct them. Money damages cannot purchase records that no longer exist. Standard civil discovery is useless against destroyed evidence. The writ is the only vehicle capable of compelling compliance before the June 30 deadline renders the petition moot. Continental Baking Co. v. Katz (1968) 68 Cal.2d 512 — the purpose of injunctive relief is to preserve the subject matter until merits can be adjudicated."},
  ]},
  {title:"Ex Parte TRO — CCP §§ 526, 527",color:RED,items:[
    {label:"Likelihood of Success on the Merits",text:"HMIS Privacy Notice mandatory 5-day rule violated. H&S § 123110 mandatory deadlines violated. County's partial un-redaction of Petitioner's own PTSD/DV disclosures (then re-redacted, then restored after challenge) proves prior redactions were not legally justified. 50 documented requests over 18 months with no compliant response. High likelihood of success on writ."},
    {label:"Irreparable Harm",text:"Audit logs are unique and unreconstructable. Cedars-Sinai Medical Center v. Superior Court: courts have inherent power to prevent spoliation of unique electronic evidence. June 30 contract termination = imminent hard deadline with no extension possible. Vendor migration environments regularly cause backend audit log loss at the interface level. No dollar amount can replace destroyed records — and for a PTSD survivor whose location and trauma disclosures were already misused, the loss of the accountability trail is non-compensable."},
    {label:"Balance of Harms",text:"Harm to Petitioner: total and permanent loss of the evidentiary foundation of his writ petition and related civil claims. Harm to County from the preservation order: zero. The order asks Respondents to do nothing more than maintain the status quo of electronic records they are federally required to retain for 7 years anyway. A do-not-delete instruction costs nothing."},
    {label:"Public Interest",text:"The public interest is served, not harmed, by requiring a public agency to comply with its own published privacy policies and state health records law. Federal HUD CoC regulations and the McKinney-Vento Act create a federal interest in HMIS data integrity and client access rights. Compliance with those mandates IS the public interest. The County cannot credibly argue that violating its own stated client-rights policies serves the public."},
  ]},
  {title:"Ministerial Duty Sources",color:GREEN,items:[
    {label:"OC HMIS Privacy Notice (Exhibit A)",text:"Five business days for: (1) correction of inaccurate info; (2) copy of consent form; (3) copy of privacy notice; (4) copy of HMIS records; (5) current list of participating organizations with access to Petitioner's data. Mandatory. No stated exceptions. Client Consent Form (Exhibit A-1) confirms breadth: PPI, PHI, intake data, assessments, case notes, DV history, mental health disclosures, household data, photograph."},
    {label:"Health & Safety Code § 123110",text:"5 working days to permit inspection. 15 days to transmit copies. May charge copying fees but cannot withhold without identifying a specific statutory exception. Respondents have never identified any exception in 18 months. Their own partial un-redaction of Petitioner's PTSD/DV disclosures confirms no third-party privacy exception justified the original withholding."},
    {label:"CPRA — Gov. Code § 7920.000 et seq.",text:"10 days to determine whether request seeks disclosable records. Must identify specific exemptions if withholding. Grievance records, HMIS administrative policies, internal complaint logs, email correspondence related to Petitioner's files are public records subject to disclosure. Ticket #HFI00032897 (United Way) is a public administrative record."},
    {label:"HIPAA Right of Access — 45 CFR § 164.524",text:"Individual's right of access to protected health information. 30-day federal deadline (California law provides shorter, stronger protections). Cannot deny access without a specific HIPAA exception. CMIA (Civil Code § 56 et seq.) provides additional California-law protections that supplement HIPAA. Petitioner expressly invoked § 164.524 in his May 22, 2026 email to HMIS leadership."},
    {label:"Spoliation Doctrine — Cedars-Sinai",text:"Cedars-Sinai Medical Center v. Superior Court: California courts have inherent power to issue orders preventing spoliation and preserving evidence needed for fair adjudication. Once litigation is reasonably anticipated, parties have a common-law duty to preserve relevant evidence. Petitioner's Notice of Claim was received by the County on May 15, 2026 — from that date, Respondents had a duty to preserve litigation-relevant evidence. They announced a data migration 16 days later."},
  ]},
];


// ==================== FIXED SCENARIOS ARRAY ====================
const SCENARIOS = [
  {label:"A",title:"Grants TRO immediately + sets OSC",prob:"Likely if papers are well-organized",color:"#1f7a45",colorL:"rgba(31,122,69,0.10)",
   what:"Judge reads your papers, finds the June 30 deadline compelling, and issues the TRO from the bench. Sets an Order to Show Cause for a preliminary injunction hearing, ideally within 14–21 days.",
   say:`"Your Honor, thank you. I would ask the Court to ensure the order specifically covers: one, the system-generated audit logs and access metadata, not just client-facing clinical records; two, Real Party in Interest PATH Orange County, as an incoming successor-in-interest; three, a prohibition on both automated scheduled deletion and manual deletion; four, a requirement that the County provide written certification of compliance within 48 hours; and five, language that any data migration must preserve the forensic integrity of the audit logs in their pre-migration state. I would also request that the OSC be set before June 30 if the Court's calendar permits."`,
   record:["Audit logs and access metadata explicitly named in the order — not just 'client records'","PATH Orange County expressly bound as successor and Real Party in Interest","Prohibition covers automated deletion AND manual deletion AND archiving AND compression","County must file written compliance certification within 48 hours","Migration must preserve forensic pre-migration state of audit logs","Push for OSC date before June 30, 2026","Consider requesting neutral technical expert to verify preservation compliance"]},
  {label:"B",title:"Grants preservation-only TRO (modified, narrower)",prob:"Common judicial compromise",color:"#1f7a45",colorL:"rgba(31,122,69,0.10)",
   what:"Judge grants the data preservation piece but defers the records-access production question to the OSC hearing. Issues a narrower order: no deletion, no overwriting, implement litigation hold — but does not order production today.",
   say:`"Your Honor, I accept the Court's order and appreciate the preservation relief. I want to ensure the order expressly covers the backend audit logs and access metadata — not just the standard clinical printout the County already produced — as those are the records most at risk during the vendor migration. I would also request that the order expressly bind PATH Orange County as a successor-in-interest who will take custody of these records on or after July 1, and that it cover the interim period when the Office of Care Coordination assumes control."`,
   record:["Audit logs and backend metadata explicitly covered — not just clinical printout","PATH is bound even before formally assuming administration","Order covers the interim period under Office of Care Coordination, not only current vendors","Expedited briefing schedule for OSC given June 30 deadline","Right reserved to seek emergency modification if data is threatened before OSC"]},
  {label:"C",title:"Sets OSC with brief interim status quo order",prob:"Judge wants County heard first",color:"#96731f",colorL:"rgba(150,115,31,0.12)",
   what:"Judge wants to give the County an opportunity to respond but recognizes the June 30 urgency. Issues an interim status quo order pending the OSC hearing, which is set for 5–7 court days out.",
   say:`"Your Honor, I appreciate the Court's caution and I welcome a full hearing. Given that June 30 is the date the CES contracts terminate — and that date falls before any OSC date set today — I would respectfully ask that the interim status quo order make explicit that no data may be deleted, overwritten, migrated, archived, or transferred without preserving the pre-migration forensic state of the audit logs. I also ask that the OSC be set before June 30 if at all possible. I want to note for the record that even a temporary migration without a preservation order could permanently destroy the evidence before the OSC hearing occurs."`,
   record:["State explicitly: 'June 30 falls before the OSC date — that is the core of the emergency'","Interim order must cover audit logs and metadata specifically, not just standard records","County must provide written technical description of migration plan 48 hours before OSC","Ask: 'Will the Court's order expressly address what happens to the audit logs on July 1?'","Note on record: the July 6 production offer originates from a post-migration database"]},
  {label:"D",title:"County Counsel appears and makes oral commitments",prob:"Likely if notice was properly served",color:"#96731f",colorL:"rgba(150,115,31,0.12)",
   what:"County Counsel appears or calls in and verbally represents that data will be preserved, PATH will maintain records, and production is coming July 6. Judge may ask whether this renders the TRO unnecessary.",
   say:`"Your Honor, I have 50 documented instances of the County making representations about providing records and then not following through. That paper trail is Exhibit B. I respectfully request that any commitment by the County be memorialized in this Court's order — not just offered as an oral representation. Specifically, I ask that the order require: one, written confirmation of which data categories will be preserved, including audit logs and metadata; two, the name of the designated custodian effective July 1; three, confirmation of whether PATH has executed a written data preservation agreement; and four, a specific production deadline that the County will be bound to meet under court sanction. A verbal representation today cannot be enforced if the data is lost on July 1."`,
   record:["DO NOT accept verbal promises — insist on court order language","Get County Counsel's full name and bar number on the record","Ask: 'Who is the named technical custodian of Petitioner's HMIS records effective July 1, 2026?'","Ask: 'Has PATH executed a written data preservation agreement for the transition period?'","Ask: 'Do the audit logs currently exist in a format that will survive the migration?'","Ask court: 'May the County's representations be incorporated into the Court's order?'"]},
  {label:"E",title:"Requests supplemental briefing",prob:"If judge finds legal issues complex",color:"#a8501a",colorL:"rgba(168,80,26,0.10)",
   what:"Judge wants more briefing on the legal standard, standing, or scope and sets a briefing schedule. May or may not issue an interim order during the briefing period.",
   say:`"Your Honor, I understand the Court's desire for further briefing and I can provide supplemental papers on an expedited basis — within 48 to 72 hours. However, given that the CES contracts terminate on June 30 and that date falls before any briefing schedule can reasonably conclude, I respectfully request an interim preservation order to maintain the status quo during the briefing period. Without a preservation order, the supplemental briefing itself becomes moot — because the evidence will already have been destroyed before the Court issues its ruling. I am prepared to address any specific legal questions the Court identifies."`,
   record:["State: 'June 30 renders any briefing schedule moot without an interim order'","Get the specific legal questions the judge wants briefed — write them verbatim","Offer 48-72 hour turnaround on supplemental papers","Ask for interim status quo order as a condition of any briefing schedule","Confirm whether interim order will cover PATH and the transition period"]},
  {label:"F",title:"Denies TRO — sends Writ to regular calendar",prob:"Less likely with well-pleaded papers",color:"#a13a2c",colorL:"rgba(161,58,44,0.08)",
   what:"Judge denies the TRO and sends the underlying writ to a regular noticed hearing, potentially months away. This is the worst outcome for the June 30 deadline. Respond calmly, preserve the record, and know your next step.",
   say:`"Your Honor, I respectfully note my objection for the record. The June 30, 2026 contract termination is a hard deadline — once the CES contracts terminate, the audit logs that form the evidentiary basis of my writ petition face permanent destruction with no possibility of reconstruction. I ask the Court to note that I made this request, that the June 30 date is stated in the record, and that I am preserving all rights to seek emergency relief at the Court of Appeal under Code of Civil Procedure section 400 and California Rules of Court, Rule 8.112. I further request that the Court set an expedited hearing date on the underlying writ petition given the June 30 deadline, and I ask whether the Court will note for the record my request that the County voluntarily preserve the data pending any such hearing."`,
   record:["State your objection for the record — clearly, calmly, without argument","Name the June 30 date and what will happen to the audit logs after that date","State: 'I am preserving all rights to seek emergency relief at the Court of Appeal under CCP § 400'","Request expedited writ hearing date before June 30","Request that County's oral position on voluntary preservation be stated on the record","NEXT STEP: File emergency writ petition to Court of Appeal immediately under CRC Rule 8.112"]},
  {label:"G",title:"Judge questions standing / Petitioner's location",prob:"Possible threshold question before ruling",color:"#96731f",colorL:"rgba(150,115,31,0.12)",
   what:"Before ruling, the judge asks about your standing given that you relocated to LA County in February 2025. This is a threshold question — answer it fully before the judge will reach the merits.",
   say:`"Your Honor, my standing rests on three independent bases. First, I enrolled in Orange County's HMIS and CES system on October 9, 2023. The legal right to my own records vested at that moment under the HMIS Privacy Notice and Health and Safety Code section 123110. That right does not expire when I relocate — the statute protects patients, not residents. Second, the records at issue remain in Orange County's database today. Respondents are still maintaining data about me, and I am the data subject. Third, I was in active correspondence with County agencies through September 2025, submitted formal certified-mail requests in January and May 2026, and the County acknowledged and signed for those requests on May 13 through 15, 2026. The County's own receipt of my most recent requests creates a current, active duty — not a historical one."`,
   record:["State the three standing bases explicitly and number them","Cite H&S § 123110 as creating a continuing statutory right that survives relocation","Note: HMIS Privacy Notice has no geographic limitation on client access rights","Note: County signed for and acknowledged May 2026 requests — creating an active, present duty","Offer to provide supplemental authority on standing if the Court wants it in writing"]},
];

const fmt = (text) => {
  if (!text) return null;
  return text.split("\n").map((line, i) => {
    if (!line.trim()) return <div key={i} className="h-[7px]" />;

    const renderInline = (t) =>
      t.split(/(\*\*[^*]+\*\*)/g).map((p, j) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={j} className="text-[#96731f] font-semibold">{p.slice(2, -2)}</strong>
        ) : p
      );

    if (line.startsWith("- ") || /^[A-Z]\d?\./.test(line) || /^ONE:|^TWO:|^THREE:|^FOUR:|^FIFTH:/i.test(line)) {
      return (
        <div key={i} className="flex gap-3 pl-4 mb-2">
          <span className="text-[#96731f] flex-shrink-0 mt-0.5">›</span>
          <span className="leading-relaxed">{renderInline(line.replace(/^- \s*/, ""))}</span>
        </div>
      );
    }
    if (line.match(/^Q:/)) return <div key={i} className="font-bold text-[#96731f] mt-6 mb-3 text-base">{renderInline(line)}</div>;
    if (line.match(/^A:/)) {
      return (
        <div key={i} className="bg-amber-50 border-l-4 border-[#96731f] pl-5 py-4 my-4 italic leading-relaxed rounded-r">
          {renderInline(line)}
        </div>
      );
    }
    return <div key={i} className="leading-relaxed mb-3">{renderInline(line)}</div>;
  });
};

export default function WritTROModule() {
  const [tab, setTab] = useState("overview");
  const [openScript, setOpenScript] = useState(null);
  const [openD, setOpenD] = useState(null);
  const [openS, setOpenS] = useState(null);
  const [msgs, setMsgs] = useState([{
    role: "assistant",
    content: `I have read your Writ of Mandate and Ex Parte TRO in full. Your hearing is June 16 — three days away.\n\nAsk me anything.`
  }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("anthropic_api_key") || "");
  const [showKeyInput, setShowKeyInput] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);

  const printFull = (type) => {
    const printWindow = window.open('', '_blank');
    let title = "Document";
    let html = "";

    if (type === "script") {
      title = "Hearing Script";
      html = SCRIPT_STEPS.map((step, i) => `
        <div style="margin-bottom:40px; page-break-inside:avoid;">
          <strong style="font-size:1.4em; color:#96731f;">${i+1}. ${step.step}</strong>
          ${step.time ? `<div style="color:#666;margin:8px 0;">${step.time}</div>` : ''}
          <div style="margin-top:12px;">${step.content.replace(/\n/g, '<br><br>')}</div>
        </div>
      `).join('');
    } else if (type === "defense") {
      title = "Defense & Rebuttal";
      html = DEFENSE.map((d, i) => `
        <div style="margin-bottom:35px; page-break-inside:avoid;">
          <strong style="color:#a13a2c;">${d.arg}</strong><br>
          <div style="margin:12px 0;">${d.rebuttal}</div>
          <em>"${d.script}"</em>
        </div>
      `).join('');
    } else if (type === "scenarios") {
      title = "Judge Scenarios";
      html = SCENARIOS.map((s, i) => `
        <div style="margin-bottom:40px; page-break-inside:avoid;">
          <strong style="font-size:1.3em;">${s.label}. ${s.title}</strong><br>
          <small>${s.prob}</small><br><br>
          <div>${s.what}</div>
          ${s.say ? `<p style="margin:15px 0; font-style:italic;">"${s.say}"</p>` : ''}
          ${s.record ? `<strong>Get This in the Record:</strong><ul>${s.record.map(item => `<li>${item}</li>`).join('')}</ul>` : ''}
        </div>
      `).join('');
    } else if (type === "law") {
      title = "Legal Framework";
      html = LAW_SECTIONS.map(section => `
        <h2>${section.title}</h2>
        ${section.items.map(item => `
          <div style="margin-bottom:20px;">
            <strong>${item.label}</strong><br>
            ${item.text}
          </div>
        `).join('')}
      `).join('');
    }

    printWindow.document.write(`
      <html><head><title>${title} - Achterberg v. County of Orange</title>
      <style>
        body { font-family: Georgia, serif; line-height: 1.7; padding: 40px; max-width: 900px; margin: auto; }
        h1 { text-align: center; color: #a13a2c; }
        strong { color: #96731f; }
      </style>
      </head><body>
        <h1>${title}</h1>
        <h2 style="text-align:center; color:#555;">Achterberg v. County of Orange • June 16, 2026</h2>
        ${html}
      </body></html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 600);
  };

  return (
    <div className="flex flex-col h-screen bg-[#faf8f4] text-[#26303d] font-serif text-[14.2px] overflow-hidden">
      {/* HEADER */}
      <header className="bg-white border-b border-[#26303d12] px-4 sm:px-6 py-4 flex-shrink-0 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-start gap-5 mb-5">
          <div className="flex-1 min-w-0">
            <div className="uppercase tracking-[2.5px] text-[#a13a2c] text-[10px] font-medium mb-1">
              OC SUPERIOR COURT • CENTRAL JUSTICE CENTER • PRO SE MODULE
            </div>
            <h1 className="font-bold text-[22px] sm:text-2xl tracking-tight">Achterberg v. County of Orange</h1>
            <p className="text-[#26303d88] text-sm mt-1">Writ of Mandate (CCP § 1085) • Ex Parte TRO (CCP §§ 526, 527)</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="bg-[#a13a2c08] border border-[#a13a2c] rounded-2xl px-5 py-4 text-center shadow-sm flex-1 sm:min-w-[158px]">
              <div className="uppercase text-[10px] tracking-widest text-[#a13a2c] font-medium">HEARING</div>
              <div className="font-bold text-xl sm:text-2xl text-[#a13a2c]">June 16, 2026</div>
              <div className="text-[#a13a2c] text-xs">8:30 AM • 3 days</div>
            </div>
            <div className="bg-[#96731f08] border border-[#96731f] rounded-2xl px-5 py-4 text-center shadow-sm flex-1 sm:min-w-[158px]">
              <div className="uppercase text-[10px] tracking-widest text-[#96731f] font-medium">DATA CUTOVER</div>
              <div className="font-bold text-xl sm:text-2xl text-[#96731f]">June 30, 2026</div>
              <div className="text-[#96731f] text-xs">CES contracts end</div>
            </div>
          </div>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-3 -mx-1 scrollbar-hide snap-x">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium rounded-2xl border transition-all whitespace-nowrap flex-shrink-0 snap-start min-w-[138px] justify-center
                ${tab === t.id ? "bg-[#a13a2c08] border-[#a13a2c] text-[#a13a2c] shadow-sm" : "border-[#26303d12] text-[#26303d88] hover:border-[#a13a2c30] hover:text-[#26303d] hover:bg-white"}`}
            >
              <span className="text-xl">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-4xl mx-auto">

          {tab === "overview" && (
            <div className="space-y-8">
              <div className="bg-[#a13a2c08] border border-[#a13a2c] rounded-2xl p-6">
                <div className="font-bold text-[#a13a2c] mb-4">⚠ Critical Timeline</div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {l:"Papers Filed",v:"June 13, 2026",n:"Today"},
                    {l:"First Evidenced Written Request",v:"November 2024",n:""},
                    {l:"Notice of Claim Received",v:"May 15, 2026",n:"County officially on notice"},
                    {l:"Hearing",v:"June 16, 2026",n:"8:30 AM · Ex Parte Dept."},
                    {l:"⚠ Data Cutover",v:"June 30, 2026",n:"CES contracts terminate"},
                    {l:"Proposed Production",v:"July 6, 2026",n:"AFTER transition — inadequate"},
                    {l:"PATH Takes Over",v:"~July 1 + 60–90 days",n:"Incoming CES admin"}
                  ].map((item,i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border">
                      <div className="text-xs uppercase tracking-widest text-[#a13a2c]">{item.l}</div>
                      <div className="font-bold mt-1">{item.v}</div>
                      <div className="text-xs text-gray-500 mt-1">{item.n}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TRO + Writ Elements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <div className="font-medium text-[#a13a2c] mb-4">TRO Elements (CCP § 527)</div>
                  <div className="space-y-4">
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-red-100 border border-red-600 flex items-center justify-center text-xs font-bold text-red-600 flex-shrink-0">1</div><div><strong>Likelihood of Success</strong><br/>HMIS 5-day rule + H&S § 123110 + 50 violations</div></div>
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-red-100 border border-red-600 flex items-center justify-center text-xs font-bold text-red-600 flex-shrink-0">2</div><div><strong>Irreparable Harm</strong><br/>Audit logs unreconstructable once migrated — Cedars-Sinai</div></div>
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-red-100 border border-red-600 flex items-center justify-center text-xs font-bold text-red-600 flex-shrink-0">3</div><div><strong>Balance of Harms</strong><br/>Your harm: total. County's harm from preserving: zero</div></div>
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-red-100 border border-red-600 flex items-center justify-center text-xs font-bold text-red-600 flex-shrink-0">4</div><div><strong>Public Interest</strong><br/>Compliance with federal CoC mandates IS public interest</div></div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <div className="font-medium text-[#96731f] mb-4">Writ Elements (CCP § 1085)</div>
                  <div className="space-y-4">
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-700 flex items-center justify-center text-xs font-bold text-amber-700 flex-shrink-0">1</div><div><strong>Ministerial Duty</strong><br/>'Shall' within 5/15 days — HMIS Notice + H&S § 123110. No discretion.</div></div>
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-700 flex items-center justify-center text-xs font-bold text-amber-700 flex-shrink-0">2</div><div><strong>Petitioner's Right</strong><br/>Vested at HMIS enrollment Oct 9, 2023. Continues regardless of location.</div></div>
                    <div className="flex gap-3"><div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-700 flex items-center justify-center text-xs font-bold text-amber-700 flex-shrink-0">3</div><div><strong>No Adequate Remedy</strong><br/>Destroyed logs cannot be recovered. Writ is the only vehicle before June 30.</div></div>
                  </div>
                </div>
              </div>

              {/* Key Exhibits */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="font-medium text-[#1f7a45] mb-4">Key Exhibits</div>
                <ul className="space-y-3 text-sm list-disc pl-5">
                  <li>Exhibits B3 & B5 Showing Redaction of PTSD and DV Abuse from initial records request 9/19 & 10/3 2024</li>
                  <li>Exhibit B-8 Office of Care Coord Ticket for HMIS Records 11/21/24</li>
                  <li>Exhibits B-24 to B-29 Escalation of Concerns to OCHCA CEO, OC BOS et al 7/18/2025</li>
                  <li>Exhibits B-30 to 32 Escalation to authorities with acknowledgement, CA DHCS & OC CEO's Office 1/22/2026 to 2/27/2026</li>
                  <li>Exhibits B-33 to B-41 May 10-13 reiteration of information requests - certified received by 5/15/2026</li>
                  <li>Exhibit D - Notice of Claim dated 5/12/2026, received 5/15/2026 via certified mail</li>
                </ul>
              </div>

              {/* Strongest Facts */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="font-medium text-green-700 mb-4">Your Six Strongest Facts — Lead with These</div>
                <div className="space-y-5">
                  <div className="flex gap-4"><span className="text-green-600 text-xl mt-0.5">✓</span><div><strong>The June 4 Announcement</strong><br/>County created the emergency with its own announcement. You filed 9 days later. No laches — maximum urgency. Exhibit E is your anchor.</div></div>
                  <div className="flex gap-4"><span className="text-green-600 text-xl mt-0.5">✓</span><div><strong>The July 6 Production Offer Lands After June 30</strong><br/>County's own proposed production date falls after the data transition. Any post-migration production is not forensically intact. The offer itself proves the problem.</div></div>
                  <div className="flex gap-4"><span className="text-green-600 text-xl mt-0.5">✓</span><div><strong>The Un-Redaction</strong><br/>OCHCA redacted your own DV/PTSD disclosures, then restored them after your challenge. The partial un-redaction proves the original redactions were not legally required. Documented bad faith on the record.</div></div>
                  <div className="flex gap-4"><span className="text-green-600 text-xl mt-0.5">✓</span><div><strong>QMS Clerk's Admission</strong><br/>January 2025: OCHCA QMS clerk stated their job was to 'make complaints go away.' This is the legal definition of futility that excuses exhaustion of administrative remedies.</div></div>
                  <div className="flex gap-4"><span className="text-green-600 text-xl mt-0.5">✓</span><div><strong>50 Requests, 18 Months — Exhibit B</strong><br/>A 50-item Chronological Matrix spanning September 2024 through June 2026. Systemic non-compliance, not isolated delay. The Matrix is your most powerful exhibit.</div></div>
                  <div className="flex gap-4"><span className="text-green-600 text-xl mt-0.5">✓</span><div><strong>Notice of Claim — May 15, 2026</strong><br/>County received formal litigation notice. From May 15, Respondents had a common-law duty to preserve evidence. They announced a data migration 16 days later.</div></div>
                </div>
              </div>

              {/* Parties at a Glance */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6">
                <div className="font-medium text-gray-600 mb-4">Parties at a Glance</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {r:"Petitioner (You)",n:"Alan Achterberg, Pro Se",note:"HMIS enrolled Oct 9, 2023"},
                    {r:"Respondent 1",n:"County of Orange",note:"CoC funding/oversight body"},
                    {r:"Respondent 2",n:"OCHCA",note:"Behavioral health records, QMS"},
                    {r:"Respondent 3",n:"OC Office of Care Coordination",note:"CES Lead Agency, HMIS oversight"},
                    {r:"Real Party (Outgoing)",n:"OC United Way",note:"Current CES admin — ends June 30"},
                    {r:"Real Party (Outgoing)",n:"Friendship Shelter",note:"Current contractor — ends June 30"},
                    {r:"Real Party (Incoming)",n:"PATH Orange County",note:"New CES admin July 1+"}
                  ].map((p,i) => (
                    <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                      <div className="text-xs uppercase tracking-widest text-gray-500">{p.r}</div>
                      <div className="font-semibold mt-1">{p.n}</div>
                      <div className="text-xs text-gray-500 mt-1">{p.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "script" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="bg-[#96731f12] border border-[#96731f] rounded-2xl p-5 text-sm">Read each step before the hearing.</div>
                <button onClick={() => printFull("script")} className="px-6 py-3 bg-white border border-gray-300 rounded-2xl text-sm hover:bg-gray-50 font-medium">
                  🖨️ Print Full Script
                </button>
              </div>
              {SCRIPT_STEPS.map((step, i) => (
                <div key={i} className="mb-4">
                  <div onClick={() => setOpenScript(openScript === i ? null : i)}
                    className={`flex items-center gap-4 px-6 py-5 rounded-2xl border cursor-pointer transition-all ${openScript === i ? "bg-[#f2efe6] border-[#96731f]" : "bg-white border-gray-200 hover:border-[#96731f50]"}`}>
                    <div className="w-9 h-9 rounded-full border flex items-center justify-center font-bold text-[#96731f] flex-shrink-0">{i+1}</div>
                    <div className="flex-1">
                      <div className="font-semibold">{step.step}</div>
                      <div className="text-xs text-gray-500">{step.time}</div>
                    </div>
                    <span>{openScript === i ? "▲" : "▼"}</span>
                  </div>
                  {openScript === i && <div className="bg-[#f2efe6] border border-[#96731f] border-t-0 rounded-b-2xl p-7">{fmt(step.content)}</div>}
                </div>
              ))}
            </div>
          )}

          {tab === "defense" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="bg-[#a13a2c08] border border-[#a13a2c] rounded-2xl p-5 text-sm">Know every argument cold.</div>
                <button onClick={() => printFull("defense")} className="px-6 py-3 bg-white border border-gray-300 rounded-2xl text-sm hover:bg-gray-50 font-medium">
                  🖨️ Print Full Defense
                </button>
              </div>
              {DEFENSE.map((d, i) => (
                <div key={i} className="mb-4">
                  <div onClick={() => setOpenD(openD === i ? null : i)}
                    className={`flex items-center gap-4 px-6 py-5 rounded-2xl border cursor-pointer transition-all ${openD === i ? "bg-[#f2efe6] border-[#a13a2c]" : "bg-white border-gray-200 hover:border-[#a13a2c50]"}`}>
                    <span className="text-[#a13a2c] text-xl">⚔</span>
                    <div className="flex-1 font-semibold">"{d.arg}"</div>
                    <span>{openD === i ? "▲" : "▼"}</span>
                  </div>
                  {openD === i && (
                    <div className="bg-[#f2efe6] border border-[#a13a2c] border-t-0 rounded-b-2xl p-7">
                      <div className="mb-5">{d.rebuttal}</div>
                      <div className="bg-[#96731f12] border border-[#96731f] rounded-xl p-5 italic">"{d.script}"</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "law" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm text-gray-600">Legal Framework sections.</div>
                <button onClick={() => printFull("law")} className="px-6 py-3 bg-white border border-gray-300 rounded-2xl text-sm hover:bg-gray-50 font-medium">
                  🖨️ Print Legal Framework
                </button>
              </div>
              {LAW_SECTIONS.map((section, si) => (
                <div key={si} className="mb-8">
                  <div className="uppercase tracking-widest text-sm font-medium mb-4 text-[#1f7a45]">{section.title}</div>
                  {section.items.map((item, ii) => (
                    <div key={ii} className="bg-white border border-gray-200 rounded-2xl p-6 mb-5 border-l-4" style={{borderLeftColor: GREEN}}>
                      <div className="font-semibold mb-3 text-[#1f7a45]">{item.label}</div>
                      <div className="text-[13.6px] leading-relaxed">{item.text}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {tab === "scenarios" && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm text-gray-600">Judge Scenarios and recommended responses.</div>
                <button onClick={() => printFull("scenarios")} className="px-6 py-3 bg-white border border-gray-300 rounded-2xl text-sm hover:bg-gray-50 font-medium">
                  🖨️ Print Scenarios
                </button>
              </div>
              {SCENARIOS.map((s, i) => (
                <div key={i} className="mb-4">
                  <div onClick={() => setOpenS(openS === i ? null : i)}
                    className={`flex items-center gap-4 px-6 py-5 rounded-2xl border cursor-pointer transition-all ${openS === i ? "bg-[#f2efe6] border-[#96731f]" : "bg-white border-gray-200 hover:border-[#96731f50]"}`}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0" 
                         style={{backgroundColor: s.colorL, color: s.color}}>
                      {s.label}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{s.title}</div>
                      <div className="text-xs text-gray-500">{s.prob}</div>
                    </div>
                    <span>{openS === i ? "▲" : "▼"}</span>
                  </div>
                  {openS === i && (
                    <div className="bg-[#f2efe6] border border-[#96731f] rounded-b-2xl p-7 space-y-6">
                      <div>{s.what}</div>
                      {s.say && <div className="bg-white border border-[#96731f] rounded-xl p-5 italic">"{s.say}"</div>}
                      {s.record && (
                        <div className="bg-white border border-[#96731f] rounded-xl p-5">
                          <div className="font-medium text-[#96731f] mb-3">Get This in the Record</div>
                          <ul className="list-disc pl-5 space-y-1">
                            {s.record.map((item, idx) => <li key={idx}>{item}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "coach" && <div className="py-12 text-center text-gray-500">Coach Me Tab Ready</div>}
        </div>
      </main>
    </div>
  );
}