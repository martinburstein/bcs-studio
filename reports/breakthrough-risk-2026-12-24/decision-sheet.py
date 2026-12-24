"""Rebuild and validate the four public print guides on macOS."""
import json, os, sys
from pathlib import Path
from io import BytesIO
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

os.umask(0o077)
os.chdir(Path(__file__).resolve().parent)
links = [r['url'] for r in json.loads(Path('evidence/sources.json').read_text())]
# Preserve the exact edition even when the catalogue gains a companion table.
citations = {
    "usStatement": "https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security",
    "canadianAdvisory": "https://www.cyber.gc.ca/en/guidance/advances-artificial-intelligence-reinforce-need-prepare-future-cryptographic-threats",
    "census": "https://www.census.gov/about/history/census-records-family-history/census-records/72-year-rule.html",
    "ukPayments": "https://www.legislation.gov.uk/uksi/2017/752/pdfs/uksi_20170752_en.pdf#page=55",
    "ibitCover": "https://www.sec.gov/Archives/edgar/data/1980994/000143774925024228/bit20250731_424b3.htm",
    "ibitQuarterly": "https://www.sec.gov/Archives/edgar/data/1980994/000143774926035539/ibit20260930_10q.htm",
    "fedCase": "https://www.federalreserve.gov/econres/notes/feds-notes/in-the-shadow-of-bank-run-lessons-from-the-silicon-valley-bank-failure-and-its-impact-on-stablecoins-20251217.html",
    "secChronology": "https://www.sec.gov/newsroom/speeches-statements/gensler-x-account",
    "ftcAdvice": "https://consumer.ftc.gov/consumer-alerts/2024/03/never-move-your-money-protect-it-thats-scam"
}
assert all(links.count(url)==1 for url in citations.values())
for face, filename in [('Body','Arial'),('Bold','Arial Bold'),('Code','Courier New Bold'),('Serif','Georgia')]:
    pdfmetrics.registerFont(TTFont(face,'/System/Library/Fonts/Supplemental/'+filename+'.ttf'))
buf=BytesIO()
c=canvas.Canvas(buf,pagesize=(612,792),invariant=1,pageCompression=1,lang='en-US')
c.setTitle('Cryptographic risk | Decisions before the cause is known')
c.setAuthor('BCS Studio')
ink, muted, paper, white, gold, sea, brick, blue, line = [HexColor('#'+s) for s in
    '183432 455F58 F4ECDE FFFBF3 E2A24B 226E67 A34638 315B73 CDBFAC'.split()]
def rect(x,y,w,h,color,r=0,edge=None):
    c.setFillColor(color)
    if edge:
        c.setStrokeColor(edge)
        c.setLineWidth(.6)
    c.roundRect(x,792-y-h,w,h,r,fill=1,stroke=int(edge is not None))
def txt(x,y,s,font='Body',size=11,color=ink,width=526):
    w=pdfmetrics.stringWidth(s,font,size)
    assert w<=width and x+w<590,(s,w,width)
    c.setFont(font,size)
    c.setFillColor(color)
    c.drawString(x,792-y,s)
    return w
def paragraph(x,y,s,width,limit=3,size=11,lead=14.6):
    parts=[]
    for word in s.split():
        if not parts or pdfmetrics.stringWidth(parts[-1]+' '+word,'Body',size)>width:
            parts.append(word)
        else: parts[-1]+=' '+word
    assert len(parts)<=limit,parts
    for i,part in enumerate(parts): txt(x,y+i*lead,part,'Body',size,ink,width)
used=[]
printed=[]
guide_index={}
def record_guide(dest,page):
    refs=[str(a.get_object()['/A']['/URI']) for a in page['/Annots']]
    assert refs==[item['url'] for item in printed]
    assert all(item["label"] for item in printed)
    guide_index[dest.name]=printed.copy()

def cite(x,y,label,key,limit):
    url=citations[key]
    used.append(url)
    printed.append(dict(url=url,label=" ".join(label.split())))
    w=txt(x,y,label,'Bold',9.6,sea,limit)
    rect(x,y+2.2,w,.45,sea)
    c.linkURL(url,(x,792-y-4,x+w,792-y+10),relative=0,thickness=0)
rect(0,0,612,792,paper)
rect(0,0,612,119,ink)
rect(42,22,45,3,gold)
txt(42,43,'BCS STUDIO    /    DECISION BRIEF                         24 DEC 2026','Code',10,white)
txt(42,82,'Cryptographic risk','Serif',32,white)
txt(43,103,'What to do before the cause is known','Body',13,white)
for x,tone in [(488,sea),(517,gold),(546,brick)]:
    rect(x+9,68,2,6,tone)
    rect(x+8,66,4,3,gold,1)
    rect(x,73,20,16,tone,3)
    rect(x+3,77,14,7,white,2)
    for e in [6,12]: rect(x+e,79,2,2,ink)
    rect(x+4,90,12,8,tone,2)
txt(42,147,'Which decisions would be costly to delay?','Bold',16)
paragraph(42,168,'NIST urged faster adoption of post-quantum cryptography for critical systems. On December 5, Canada reported no evidence of broad compromise from the advances it reviewed. Neither advisory predicts a market crash.',526,3,11.3,15)
cite(42,216,'NIST statement','usStatement',140)
cite(131,216,'Canadian Cyber Centre advisory','canadianAdvisory',240)
def panel(i,x,y,color,name,title,copy,source,key):
    rect(x,y,256,164,white,10,line)
    txt(x+15,y+22,f'0{i}   /   '+name,'Code',9.9,color,225)
    txt(x+15,y+45,title,'Bold',13.1,ink,225)
    paragraph(x+15,y+66,copy,225,5,10.8,14.1)
    cite(x+15,y+148,source,key,225)
panel(1,42,234,sea,'PRIVACY','Which old records still matter?',
    'US census returns face a 72-year public access restriction. Check which copies still exist, who holds them and how long disclosure could cause harm. Retention alone cannot establish exposure.',
    'US Census Bureau  /  72-year rule','census')
panel(2,314,234,brick,'AUTHORIZATION','Who approved the instruction?',
    'Keep independent records of the amount, recipient and authority at the time. A payment can arrive in full while the payer disputes consent. Resolve the specific dispute before inferring a wider failure.',
    'UK payment rules  /  2017 text, reg. 75','ukPayments')
panel(3,42,411,blue,'CUSTODY','Who can obtain the asset?',
    'Individual IBIT shareholders cannot redeem directly with the trust. Check the holder’s rights, which custodian actually holds assets and when sale proceeds become usable. Naming a backup says little about its role.',
    'IBIT  /  Prospectus','ibitCover')
cite(165,559,'Q3 2026 filing','ibitQuarterly',116)
panel(4,314,411,sea,'PAYMENT CONTINUITY','Did the recipient get paid?',
    'USDC returned to a dollar on March 13, 2023. By March 15, Circle reported the backlog largely cleared. Check each old payment against the recipient’s deadline even when the price recovers.',
    'Federal Reserve  /  2023 banking episode','fedCase')
rect(42,596,528,.7,line)
txt(42,618,'WHEN A REPORT BREAKS','Code',10,brick)
txt(42,645,'Protect people first. Verify the cause separately.','Serif',17.2)
paragraph(42,667,'Check the original warning. If a deadline is at risk, arrange help through a known channel. Record who missed a payment and what remains due. Several reports may trace back to one outage. Never transfer funds because an unexpected message says it will protect them.',526,4,11,14.4)
cite(42,728,'SEC  /  False announcement in 2024','secChronology',200)
cite(248,728,'FTC  /  Money transfer scams','ftcAdvice',200)
rect(42,751,528,.6,line)
txt(42,770,'Public research   /   No investment recommendation','Body',9.4,muted)
txt(437,770,'BCS STUDIO   /   01','Code',9.5,muted)
c.showPage()
c.save()
data=buf.getvalue()
doc=PdfReader(BytesIO(data))
assert len(doc.pages)==1
page=doc.pages[0]
assert len(used)==len(set(used))==9
assert sorted(a.get_object()['/A']['/URI'] for a in page['/Annots'])==sorted(used)
for term in ['Cryptographic risk','72-year','IBIT','March 15','Never transfer funds']:
    assert term in page.extract_text().replace('\n',' '),term
dest=Path('Decision-sheet.pdf')
record_guide(dest,page)
if '--check' in sys.argv:
    assert dest.read_bytes()==data,'Regenerate Decision-sheet.pdf'
else:
    dest.write_bytes(data)
print('One page, nine distinct links matched the source catalogue. Key text extracted.')

# The household page stands on its own if printed apart from the brief.
citations={
    "scam": "https://consumer.ftc.gov/consumer-alerts/2024/03/never-move-your-money-protect-it-thats-scam",
    "paid": "https://consumer.ftc.gov/articles/what-do-if-you-were-scammed",
    "venmo": "https://help.venmo.com/cs/articles/my-outgoing-payment-is-pending-vhel276",
    "zellestatus": "https://www.wellsfargo.com/help/online-banking/zelle-faqs/",
    "pending": "https://www.frbservices.org/financial-services/fedwire-funds-service/fedwire-funds-service-business-continuity-guide/",
    "relay": "https://www.ada.gov/resources/effective-communication/",
    "app": "https://www.consumerfinance.gov/compliance/compliance-resources/deposit-accounts-resources/electronic-fund-transfers/electronic-fund-transfers-faqs/",
    "lost": "https://www.federalreserve.gov/frrs/regulations/section-10056-liability-of-consumer-for-unauthorized-transfers.htm",
    "debit": "https://www.federalreserve.gov/frrs/regulations/section-100511-procedures-for-resolving-errors.htm",
    "credit": "https://www.federalreserve.gov/frrs/regulations/section-102613-billing-error-resolution.htm",
    "freeze": "https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-freeze-or-security-freeze-on-my-credit-report-en-1341/",
    "health": "https://consumer.ftc.gov/articles/what-know-about-medical-identity-theft"
}
assert all(links.count(url)==1 for url in citations.values())
used=[]
printed=[]
buf=BytesIO()
c=canvas.Canvas(buf,pagesize=(612,792),invariant=1,pageCompression=1,lang='en-US')
c.setTitle('When a security alert arrives | US household guide')
c.setAuthor('BCS Studio')
rect(0,0,612,792,white)
rect(42,27,46,3,brick)
txt(42,49,'BCS STUDIO    /    US HOUSEHOLD GUIDE                         24 DEC 2026','Code',10,sea)
txt(42,88,'When a security alert arrives','Serif',30)
rect(42,105,528,101,paper,9)
txt(57,128,'Call a number you already trust. You can use a relay service.','Bold',13)
paragraph(57,149,'Ignore links and phone numbers in the alert. Never share a code or recovery phrase or move money because a caller says it will keep your funds safe. If you paid someone, ask the provider about recovery right away. Refunds are uncertain.',496,3,11.2,14.3)
cite(57,195,'FTC  /  Unexpected instructions','scam',184)
cite(245,195,'FTC  /  If you already paid','paid',166)
cite(416,195,'ADA  /  Relay calls','relay',130)
def household_row(i,y,title,body,sources,lines=3):
    rect(42,y,528,.6,line)
    txt(42,y+23,f'0{i}','Code',13,brick)
    txt(72,y+23,title,'Bold',13.5)
    paragraph(72,y+43,body,495,lines,11.2,14.6)
    for x,label,key in sources:
        cite(x,y+43+lines*14.6+2,label,key,569-x)
household_row(1,222,'A payment I approved is still pending',
    'Keep the reference. Before you pay again, ask why the first payment is pending and whether it can still arrive. If rent or another essential bill is due, contact the provider and recipient now. Ask when any returned money will be available.',
    [(72,'Venmo  /  Pending payments','venmo'),(221,'Wells Fargo  /  Zelle','zellestatus'),(342,'Federal Reserve  /  Bank guidance','pending')])
household_row(2,325,'I lost my debit card or see an unfamiliar withdrawal',
    'Report it to the bank now. If a payment app is involved, notify it too. Reporting within two business days of learning a card is missing can limit liability. For covered transfers the bank generally needs oral or written notice within 60 days after sending the first statement showing the error. Ask if written confirmation is due within ten business days.',
    [(72,'Regulation E  /  Lost cards','lost'),(238,'Regulation E  /  Reporting errors','debit'),(429,'CFPB  /  Payment apps','app')],4)
household_row(3,441,'My credit card bill shows an error',
    'Call promptly. For the federal billing error procedure, the creditor generally must receive written notice at its designated billing error address within 60 days after sending the first statement showing the error. Identify the account, amount and issue. Keep delivery proof.',
    [(72,'Regulation Z  /  Written billing disputes','credit')])
household_row(4,544,'The notice says someone obtained my information',
    'Confirm which records were involved. A free freeze at each of the three nationwide credit bureaus can help prevent new credit in your name. For unfamiliar medical bills, check your insurer’s statement and care records. Ask the provider in writing to correct errors.',
    [(72,'CFPB  /  Credit freezes','freeze'),(238,'FTC  /  Medical identity theft','health')])
rect(42,651,528,85,paper,9)
txt(57,673,'Keep a private record','Bold',12.8)
txt(57,692,'Keep copies of messages separately. Leave account numbers and codes off this page.','Body',10.9)
for x,s,r in [(57,'Statement sent',218),(231,'First contact',370),(385,'Reply due',555)]:
    w=txt(x,718,s,'Bold',10,muted)
    rect(x+w+5,719,r-x-w-5,.5,muted)
txt(42,762,'US consumer accounts only. Other rules can apply to wires, crypto and business accounts.','Body',10,muted)
c.showPage()
c.save()
data=buf.getvalue()
doc=PdfReader(BytesIO(data))
assert len(doc.pages)==1 and len(set(used))==len(used)==len(citations)==12
page=doc.pages[0]
assert sorted(a.get_object()['/A']['/URI'] for a in page['/Annots'])==sorted(used)
body=' '.join(page.extract_text().split())
for term in ['When a security alert arrives','two business days','ten business days','written notice','Reply due','relay service','payment app']:
    assert term in body,term
assert body.count('within 60 days')==2
dest=Path('Household-guide.pdf')
record_guide(dest,page)
if '--check' in sys.argv:
    assert dest.read_bytes()==data,'Regenerate Household-guide.pdf'
else:
    dest.write_bytes(data)
print('Household guide verified. One page, twelve links, both notice periods checked.')

# Keep the calendar in date order and match its sources to the live review.
import re
schedule=Path('evidence/watchlist.md').read_text().split('## Provider milestones in 2027\n')[1].split('\n\nOne date')[0]
observations=[(s.split('**')[1],re.findall(r'\]\((https://[^)]+)\)',s.split('|')[2]))
              for s in schedule.splitlines() if s.startswith('| **')]
agenda=[
 ('15 January','15 JAN',['Cloudflare'],'blog.cloudflare.com','Provider-managed certificates',
  'Confirm coverage on the visitor’s connection. Customers who manage their own affected certificates should act before February 23.'),
 ('19 January','19 JAN',['Coinbase'],'coinbase.com','Target of all bitcoin held in custody',
  'Which balances meet the stated criterion? Check exceptions, transfers in progress and continued customer access.'),
 ('31 January','31 JAN',['Binance.com'],'binance.com','Selected infrastructure upgrades',
  'The company reported about 80% of planned work complete in December. Ask which services changed and who uses them.'),
 ('February','FEB',['Solana'],'solana.com','Revised network targets',
  'February is the earliest expected start. Check the live release, wallet support and whether the recipient can match deposits to accounts.'),
 ('10 February','10 FEB',['Let’s Encrypt'],'letsencrypt.org','Earlier change to certificate lifetimes',
  'The new default is 64 days, including renewals. Check whether the new certificate was installed on the backup service as well.'),
 ('23 February','23 FEB',['Microsoft'],'github.com','Windows trust change',
  'Which applications depend on the affected certificates? Check service on Windows separately from the March change in Edge.'),
 ('End of February','END FEB',['Coinbase'],'coinbase.com','The 85% target',
  'Ask what was counted. A percentage of wallets, asset types or dollar balances would give three different answers.'),
 ('1 March','1 MAR',['DigiCert','Reuse'],'knowledge.digicert.com knowledge.digicert.com','New 99-day limit and earlier checks of domain control',
  'The limit applies to certificates issued from 17:00 UTC. A domain check may need repeating while the current certificate is still valid.'),
 ('15 March','15 MAR',['Chrome','Edge'],'blog.google learn.microsoft.com','Browser trust change',
  'Check affected versions, exceptions for local trust and actual service interruptions. A browser warning alone cannot establish fraud.'),
 ('During March','MAR',['AWS'],'aws.amazon.com','Cloud service coverage',
  'Which services offer the change? How often do customers actually use it? Check older applications and additional service providers.'),
 ('31 March','31 MAR',['Circle'],'circle.com','Issuer controls',
  'Confirm the scope for administration, issuance and custody separately. An exchange still needs to confirm deposits reached customer accounts.'),
 ('First quarter','Q1',['BitGo'],'bitgo.com','Target of 100% of covered bitcoin balances',
  'Compare with the reported December figure above 87% using the same definition. Check how assets held by other firms enter the count.'),
 ('By the end of June','BY END OF JUN',['BitGo'],'bitgo.com','Signing software',
  'BitGo aims to have two signing tools ready for production. Check which services actually use them and which accounts they cover.'),
 ('First half of 2027','FIRST HALF',['Meta'],'engineering.fb.com','WhatsApp rollout',
  'Compare new and existing conversations by type and device. Check backups and older copies separately.')]
assert len(observations)==len(agenda)==14
citations={}
for i,((day,urls),(expected,short,names,sites,title,copy)) in enumerate(zip(observations,agenda)):
    assert day==expected and len(names)==len(urls)==len(sites.split()),(day,expected,urls)
    for j,(url,domain) in enumerate(zip(urls,sites.split())):
        assert url.split('/')[2].removeprefix('www.')==domain and links.count(url)==1
        citations[i,j]=url
used=[]
printed=[]
buf=BytesIO()
c=canvas.Canvas(buf,pagesize=(612,792),invariant=1,pageCompression=1,lang='en-US')
c.setTitle('What to verify in 2027 | First half')
c.setAuthor('BCS Studio')
rect(0,0,612,792,white)
rect(42,26,46,3,brick)
txt(42,48,'BCS STUDIO    /    FIRST HALF OF 2027                         24 DEC 2026','Code',10,sea)
txt(42,79,'What to verify in 2027','Serif',30)
paragraph(42,99,'Open the underlined sources for the plans. Look for evidence that customers can still complete payments and other tasks. These dates cannot predict a breakthrough.',526,2,11.1,14)
for i,(_,short,names,sites,title,copy) in enumerate(agenda):
    y=122+42*i
    rect(42,y,528,.55,line)
    txt(42,y+14,short,'Code',11,brick,102)
    x=42
    for j,name in enumerate(names):
        cite(x,y+30,name,(i,j),145-x)
        printed[-1]["label"]=agenda[i][0]+" · "+name
        x+=pdfmetrics.stringWidth(name,'Bold',9.6)+10
    txt(158,y+13,title,'Bold',11.6,ink,412)
    paragraph(158,y+25,copy,412,2,10.3,11.7)
rect(42,712,528,58,paper,7)
citations['baseline']='https://cabforum.org/working-groups/server/baseline-requirements/requirements/'
assert links.count(citations['baseline'])==1 and citations['baseline'] in Path('evidence/watchlist.md').read_text()
txt(54,729,'Two changes on March 15','Bold',11.3)
cite(389,729,'CA/Browser Forum  /  §6.3.2','baseline',165)
paragraph(54,745,'New public TLS server certificates face a 100-day ceiling. Browsers separately plan to change which issuers they trust. Check both rules even if the current certificate expires later.',501,2,10.5,13.4)
c.showPage()
c.save()
data=buf.getvalue()
doc=PdfReader(BytesIO(data))
assert len(doc.pages)==1 and len(used)==17 and len(set(used))==16
page=doc.pages[0]
assert sorted(a.get_object()['/A']['/URI'] for a in page['/Annots'])==sorted(used)
body=' '.join(page.extract_text().split())
for _,short,names,sites,title,copy in agenda:
    for term in [short,*names,title,copy]:
        assert term in body,term
dest=Path('Verification-calendar.pdf')
record_guide(dest,page)
if '--check' in sys.argv:
    assert dest.read_bytes()==data,'Regenerate Verification-calendar.pdf'
else:
    dest.write_bytes(data)
print('Fourteen calendar entries checked against the milestone table. Seventeen source links verified.')

# A paper-only record for one claim. No form actions, account fields or storage.
citations={
    "cust": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/crypto-asset-custody-basics-retail-investors-investor-bulletin-0",
    "share": "https://www.sec.gov/Archives/edgar/data/1980994/000143774925024228/bit20250731_424b3.htm",
    "books": "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20250930-updated-guidance-custodial-structures",
    "rep": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-2",
    "us": "https://help.coinbase.com/en/coinbase/other-topics/account-protection/disclosures",
    "proof": "https://www.ic3.gov/home/faq",
    "eu": "https://eur-lex.europa.eu/eli/reg_del/2025/294/oj/eng",
    "alert": "https://consumer.ftc.gov/consumer-alerts/2024/03/never-move-your-money-protect-it-thats-scam"
}
assert all(links.count(url)==1 for url in citations.values())
used=[]
printed=[]
buf=BytesIO()
c=canvas.Canvas(buf,pagesize=(612,792),invariant=1,pageCompression=1,lang='en-US')
c.setTitle('What can I count on? | Crypto custody worksheet')
c.setAuthor('BCS Studio')
rect(0,0,612,792,white)
rect(0,0,612,111,ink)
rect(42,20,46,3,gold)
txt(42,41,'BCS STUDIO    /    CRYPTO CUSTODY WORKSHEET                   24 DEC 2026','Code',10,white)
txt(42,76,'What can I count on?','Serif',29,white)
txt(42,97,'Use one page per obligation. Write “unknown” when you cannot confirm an answer.','Body',11.1,white)
def write_line(x,y,end,label):
    w=txt(x,y,label,'Bold',10.2,muted,end-x)
    assert end-x-w>65,label
    rect(x+w+6,y+1,end-x-w-6,.56,muted)
def topic(num,y,title):
    txt(42,y,'0'+str(num),'Code',12.5,brick,27)
    txt(71,y,title,'Bold',13.4,ink,491)
topic(1,137,'What is the legal claim?')
paragraph(71,156,'Check the agreement and statement. A fund share, an asset held by a custodian and a wallet you control give you different ways to recover. A fund shareholder may need to work through a broker.',495,2,10.9,14)
write_line(71,197,321,'Company and product')
write_line(338,197,570,'Terms dated')
cite(71,217,'SEC  /  Types of custody','cust',145)
cite(229,217,'IBIT  /  Who can redeem shares','share',200)
rect(42,229,528,.6,line)
topic(2,251,'What was due, and what became available?')
paragraph(71,269,'Compare the same units and time zone. If a transfer is pending, confirm its status through a known channel before considering another. A falling price alone cannot explain missing units.',495,2,10.9,14)
write_line(71,310,321,'Units owed')
write_line(338,310,570,'Due by')
write_line(71,336,321,'Units usable')
write_line(338,336,570,'First usable at')
cite(71,356,'New York DFS  /  Custody records','books',240)
rect(42,368,528,.6,line)
topic(3,390,'Did the right person approve the specific instruction?')
paragraph(71,408,'Keep the original instruction and independent evidence of approval separately. If a transaction looks wrong, notify the provider promptly. For a brokerage account, report it in writing immediately.',495,2,10.9,14)
write_line(71,448,321,'Evidence of consent')
write_line(338,448,570,'Still disputed')
cite(71,468,'SEC  /  Reporting brokerage errors','rep',231)
rect(42,480,528,.6,line)
topic(4,502,'Which deadlines apply to this product?')
paragraph(71,520,'US Coinbase One warranty. File with local police and FBI IC3 within 45 days of Coinbase receiving the withdrawal request. Apply to Coinbase within 45 days of the transaction. Save the IC3 copy before closing the page. Supply both reports to Coinbase. Check all eligibility conditions.',495,3,10.9,14)
cite(71,564,'Coinbase  /  Limited warranty','us',176)
cite(258,564,'FBI  /  Saved complaint','proof',151)
paragraph(71,584,'EU example. A covered crypto service provider must acknowledge a complaint without undue delay. The usual two-month limit concerns its decision. Payment can still be outstanding.',495,2,10.9,14)
cite(71,616,'EU  /  2025/294, Articles 4 and 6','eu',259)
write_line(71,643,321,'Report due')
write_line(338,643,570,'Receipt confirmed')
write_line(71,669,321,'Follow up by')
write_line(338,669,570,'Next decision')
rect(42,689,528,77,paper,8)
txt(55,709,'Keep this page private','Bold',12)
paragraph(55,726,'Leave off account numbers, wallet addresses, codes and recovery phrases. Never move funds because an unexpected message says it will protect them. This worksheet does not file a report.',496,2,10.5,13)
cite(55,756,'FTC  /  Fraud warnings','alert',251)
c.showPage()
c.save()
data=buf.getvalue()
doc=PdfReader(BytesIO(data))
assert len(doc.pages)==1 and len(used)==len(set(used))==len(citations)==8
page=doc.pages[0]
assert '/AcroForm' not in doc.trailer['/Root']
assert sorted(a.get_object()['/A']['/URI'] for a in page['/Annots'])==sorted(used)
text_content=' '.join(page.extract_text().split())
for phrase in ['Units owed','Units usable','Evidence of consent','within 45 days of Coinbase receiving the withdrawal request','within 45 days of the transaction','usual two-month','This worksheet does not file a report.']:
    assert phrase in text_content,phrase
dest=Path('Custody-worksheet.pdf')
record_guide(dest,page)
if '--check' in sys.argv:
    assert dest.read_bytes()==data,'Regenerate Custody-worksheet.pdf'
else:
    dest.write_bytes(data)
print('Custody worksheet verified. One paper page, eight sources and no form fields.')

# Preserve the labels and exact click order in the standalone reader.
index=Path('evidence/guide-index.json')
contents=json.dumps(guide_index,ensure_ascii=False,indent=2)+'\n'
if '--check' in sys.argv:
    assert index.read_text()==contents,'Rebuild the printable source index'
else:
    index.write_text(contents)
print(sum(map(len,guide_index.values())), 'print citations match the four annotated PDF pages.')
