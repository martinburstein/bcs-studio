"""Make the self-contained, printable version on this Mac. No downloads."""
import json, os, math, sys
from pathlib import Path
from io import BytesIO
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from pypdf import PdfReader

os.chdir(Path(__file__).resolve().parent)
os.umask(0o077)
book=json.loads(Path('sources.json').read_text())
faces={'A':'Arial','B':'Arial Bold','G':'Georgia','M':'Courier New Bold'}
for k,n in faces.items():
    pdfmetrics.registerFont(TTFont(k,'/System/Library/Fonts/Supplemental/'+n+'.ttf'))
data=BytesIO()
c=canvas.Canvas(data,pagesize=(612,792),invariant=1,pageCompression=1,lang='en-US')
c.setTitle('How the news spreads | A decision guide')
c.setAuthor('BCS Studio')
c.setSubject('Communication and consequences of a hypothetical claim about AI and cryptography')
ink, soft, teal, scarlet, amber, slate, border, wash, warm, white=map(lambda s:HexColor('#'+s),'192F34 425758 096D61 B5393A A45418 384F84 C8D4D0 ECF5F1 FCF1E4 FFFFFF'.split())
used=[]
def width(s,f='A',z=11):
    return pdfmetrics.stringWidth(s,f,z)
def text(x,y,s,f='A',z=11,col=ink,maxw=None,align='left'):
    w=width(s,f,z)
    if align=='right':x-=w
    if align=='center':x-=w*.5
    assert x>=24 and x+w<=589 and y<780 and (maxw is None or w<=maxw+.01),(s,x,x+w,w,maxw)
    c.setFillColor(col)
    c.setFont(f,z)
    c.drawString(x,792-y,s)
    return w
def line(x,y,a,b,col=border,t=.7):
    c.setStrokeColor(col)
    c.setLineWidth(t)
    c.line(x,792-y,a,792-b)
def box(x,y,w,h,col,r=6):
    c.setFillColor(col)
    c.roundRect(x,792-y-h,w,h,r,fill=1,stroke=0)
def wrap(x,y,w,s,z=11,dy=15,col=ink,f='A',n=5):
    rows=[]
    part=''
    for word in s.split():
        candidate=(part+' '+word).strip()
        if width(candidate,f,z)>w:
            rows.append(part)
            part=word
        else:part=candidate
    if part:rows.append(part)
    assert len(rows)<=n,(rows,n)
    for i,a in enumerate(rows):text(x,y+i*dy,a,f,z,col,w)
    return y+(len(rows)-1)*dy
def head(num,short,title,deck):
    c.bookmarkPage('p'+str(num))
    c.addOutlineEntry(title,'p'+str(num))
    c.setStrokeColor(scarlet)
    c.setLineWidth(2)
    c.circle(46,755,5,fill=0)
    text(59,40,'BCS STUDIO    /    MEDIA & PUBLIC TRUST','M',9.8,teal)
    text(572,40,short.upper(),'M',9.8,soft,align='right')
    line(40,53,572,53,ink,1.2)
    text(40,95,title,'G',29,ink,532)
    wrap(40,122,532,deck,12,16.5,soft,n=2)
    line(40,744,572,744,ink)
    text(40,764,'WORKING PAPER    /    24 DEC 2026','M',9.4,soft)
    text(572,764,'HOW THE NEWS SPREADS     %02d / 04'%num,'M',9.4,teal,align='right')
def links(y,items):
    x=40
    for name,k in items:
        w=text(x,y,name,'B',9.3,teal)
        line(x,y+2.3,x+w,y+2.3,teal,.45)
        c.linkURL(book[k]['url'],(x,792-y-4,x+w,792-y+10),relative=0,thickness=0)
        used.append(book[k]['url'])
        x+=w+16
def cap(x,y,s):text(x,y,s.upper(),'M',10,teal)
def rule(y,l,r):
    line(40,y,572,y)
    text(40,y+19,l,'B',11.2,ink,144)
    wrap(193,y+19,379,r,10.8,14,soft,n=2)
def footnote(y,s):
    wrap(40,y,532,s,9.7,13.3,soft,n=3)


head(1,'Decision guide','How the news spreads','Suppose you hear that AI has broken encryption. The first message may change what people do before anyone can verify the claim. Start with the decision in front of you.')
# The ring represents the user's hypothetical question. The routes are illustrative.
cx,cy=177,277
rays=[('TV news',0,-100,amber),('Chat',87,-75,amber),('AI reply',108,0,slate),('Markets',88,74,slate),('Service',0,100,teal),('Office',-85,74,teal),('Official',-108,0,teal),('Press',-88,-75,scarlet)]
c.setStrokeColor(scarlet)
c.setLineWidth(2.1)
c.circle(cx,792-cy,47,fill=0)
text(cx,cy-5,'AI claim','G',16,ink,align='center')
text(cx,cy+13,'UNVERIFIED','M',9.5,scarlet,align='center')
for title,dx,dy,col in rays:
    dist=math.hypot(dx,dy)
    ux,uy=dx/dist,dy/dist
    def point(a,side=0):return cx+ux*a-uy*side,cy+uy*a+ux*side
    tip=point(55)
    line(*point(dist-(23 if dy==0 else 16)),*tip,col,1.6)
    for side in [-4,4]:line(*tip,*point(61,side),col,1.6)
    text(cx+dx,cy+dy+3,title,'B',10.2,col,align='center')
cap(334,180,'Eight ways in')
for y,title,body in [
 (206,'A story can change focus.','A headline raises a broad concern. A help desk answers a question about one account.'),
 (273,'One source can travel widely.','Three sites can carry a joint statement. Count publications separately from independent findings.'),
 (341,'The response can become news.','More calls can create a queue. That queue may be real even if the original explanation was wrong.')]:
    text(334,y,title,'B',11.4,ink,239)
    wrap(334,y+16,238,body,10.4,13.3,soft,n=3)
line(40,406,572,406,ink)
text(40,438,'What can you establish now?','G',20)
rule(454,'Who said it?','Locate the dated original and the issuer’s decision of record. A genuine account can carry an unauthorized message.')
rule(502,'What was confirmed?','Separate preparation, a reported finding and an independent assessment. Ask what evidence supports a role for AI.')
rule(550,'Who is affected?','Check a specific service, period and group. A pending payment and a documented loss need different responses.')
rule(598,'What still needs help?','Confirm receipt, delays, fees and unresolved complaints. Send corrections back through the routes that carried the first account.')
box(40,651,532,49,warm)
wrap(53,671,504,'Pause unexpected requests to move money for protection or share a verification code. Use a contact route you already know. A real account problem deserves prompt help.',10.9,14,ink,'B',2)
links(725,[('SEC account timeline','sec'),('Service record','inr'),('Coinbase help','cbhelp'),('FTC guidance','protect')])
c.showPage()

head(2,'Documented case','One warning, several stories','A December 2026 warning about AI traveled through different institutions. These records establish who communicated what. They do not establish the hypothetical breakthrough.')
cap(40,174,'Dec 02    /    Government')
wrap(208,174,364,'A US joint assessment urged prompt work without finding an immediate widespread threat. The NSA separately addressed national security system owners, operators and vendors.',10.8,14,n=3)
line(40,220,572,220)
cap(40,241,'Dec 02–03 /    Industry')
wrap(208,241,364,'OpenAI, Anthropic and Google carried one endorsement. Its 54 words matched across all three sites once we removed link formatting and quotation marks. The lists of companies differed.',10.8,14,n=3)
line(40,286,572,286)
text(40,317,'Same page time, different headlines','G',20)
wrap(40,339,530,'Three AP reports carried by ITV display the same 5:25 am page stamp. The market snapshots in the text identify different moments. The final row is a separate AP recap.',11,14.5,soft,n=2)
box(40,373,532,25,ink,3)
for x,t in [(51,'DEC 03 · ET'),(149,'OPENING SUBJECT'),(381,'S&P 500'),(460,'NASDAQ'),(535,'DOW')]:
    text(x,390,t,'M',9.3,white)
for j,(clock,subject,numbers) in enumerate([
 ('9:35 am','Bitcoin and risk concerns',[-.6,-.4,-.9]),
 ('10:15 am','Bitcoin and the warning',[-.5,-.4,-.6]),
 ('1:42 pm','Nvidia and a hearing',[.2,.1,-.3]),
 ('Close','Nvidia and a mixed day',[.1,.3,-.2])]):
    y=419+30*j
    if j==2:box(40,y-18,532,29,wash,0)
    text(51,y,clock,'B',10.8)
    text(149,y,subject,'A',10.8)
    for x,v in zip([420,496,553],numbers):
        text(x,y,('%+.1f%%'%v).replace('-','−'),'B',11,teal if v>0 else scarlet,align='right')
    line(40,y+11,572,y+11)
footnote(540,'Reported daily changes, rounded. The S&P 500 moved from a reported decline to a gain while the story’s emphasis changed. The chronology cannot isolate what caused either development.')
cap(40,592,'Dec 10    /    Provider')
wrap(208,592,364,'Coinbase’s newsletter asked about portfolio concerns. Its product note addressed custodial customers and said they had no action to take on that news.',10.8,14,n=3)
line(40,636,572,636)
cap(40,656,'Dec 17    /    Canada')
wrap(208,656,364,'In Canada, the central bank cited earlier domestic guidance and set expectations for payment providers. That added oversight without establishing a customer incident.',10.8,14,n=3)
links(709,[('US statement','agency'),('NSA','security'),('OpenAI','open'),('Anthropic','anth'),('Google','goog'),('AP 9:35','ap935'),('AP 10:15','ap1015'),('AP 1:42','ap142')])
links(729,[('AP close','apend'),('Newsletter','cb10'),('Customer notice','product'),('Cyber Centre','cyber'),('Bank of Canada','bank')])
c.showPage()


head(3,'Evidence','Who hears the correction?','A public update can miss the people who need it. Count the original audience, the audience reached by the update and the people who still need help.')
text(40,178,'Where people first heard about cryptoassets','G',18.3)
wrap(40,200,532,'In the UK regulator’s 2025 survey the leading answer changed with the group. These figures concern first awareness of cryptoassets generally, not a warning about AI.',10.9,14.5,soft,n=2)
def chart(y,left,right,rows,limit):
    text(213,y,left,'B',10.5,teal)
    text(401,y,right,'B',10.5,slate)
    for i,(name,a,b) in enumerate(rows):
        row=y+26+27*i
        text(40,row,name,'A',11.1)
        for x,value,color in [(213,a,teal),(401,b,slate)]:
            box(x,row-10,119,10,wash,1)
            box(x,row-10,119*value/limit,10,color,1)
            text(x+164,row,str(value)+'%','B',10.6,color,align='right')
chart(244,'Aware of cryptoassets','Current or former owners',[
 ('Traditional media',25,7),('Social media',22,22),('Friends or family',18,32),('Online news and forums',18,22)],40)
footnote(381,'Selected categories. Bars run from 0 to 40%. The broader aware group (2,081) and the separately weighted owner sample (1,361) overlap. The owner sample includes additional recruits. This is a comparison of groups.')
line(40,409,572,409,ink)
text(40,442,'Reposts slowed after a note appeared','G',18.3)
wrap(40,463,532,'For posts on X with a Community Note, researchers estimated less sharing after the note appeared. Counting earlier activity too makes the percentage reduction smaller.',10.9,14.5,soft,n=2)
chart(508,'After the note','Including earlier activity',[
 ('Reposts',46.1,11.6),('Likes',44.1,13.3),('Views',13.5,5.5)],50)
footnote(617,'Estimated reductions 48 hours after attachment. Bars run from 0 to 50%. Slaughter and colleagues compared posts with modeled alternatives using data from 2023. None of these figures measures a change in belief.')
box(40,654,532,46,wash)
wrap(53,672,504,'Ask how many of the same people saw both versions. A million people seeing an update could include everyone who saw the original, or almost nobody who did.',10.8,14,ink,'B',2)
links(725,[('FCA survey, figures 3–4','fca'),('PNAS study','slaughter'),('Correction and trust','retract'),('First exposure and follow-up','cycle')])
c.showPage()


head(4,'Worksheet','What changed, and for whom?','Use one sheet per claim and version. Keep personal and account details out of this public-record worksheet. An unknown answer is a valid result.')
def field(y,label,x=40,end=572):
    w=text(x,y,label,'B',10.4,soft)
    line(x+w+8,y+1,end,y+1,soft,.6)
field(168,'Review time and zone',40,299)
field(168,'Next update',326,572)
for i,(title,prompt) in enumerate([
 ('Original and route','Who issued it? Where did you see it? Record the date, version and source of record.'),
 ('Claim and independent evidence','What was actually confirmed, by whom and within what limits? What ties it to AI?'),
 ('Service and customer','Which function, time and group? Record interruption, settlement and loss separately.'),
 ('Competing explanation','What else fits? What observation would narrow, reverse or strengthen the conclusion?'),
 ('Correction and remedy','Who missed the update? Check copies, languages, accessibility and unresolved cases.')]):
    y=203+i*93
    text(40,y,'0'+str(i+1),'M',11.2,teal)
    text(67,y,title,'G',15.5)
    text(67,y+18,prompt,'A',10.7,soft,503)
    line(67,y+43,572,y+43)
    line(67,y+65,572,y+65)
field(673,'Action and owner',40,312)
field(673,'Evidence needed to close',330,572)
footnote(703,'A correction can settle who spoke while leaving the underlying event unresolved. A reopened service can still have a queue. Record each outcome on its own evidence.')
c.showPage()
c.save()
payload=data.getvalue()
doc=PdfReader(BytesIO(payload))
assert len(doc.pages)==4
seen=[]
for i,page in enumerate(doc.pages,1):
    assert 'BCS STUDIO' in page.extract_text()
    assert '%02d / 04'%i in page.extract_text()
    for item in page.get('/Annots',[]):
        ref=item.get_object()
        assert ref['/Subtype']=='/Link' and ref['/A']['/S']=='/URI'
        seen.append(ref['/A']['/URI'])
        l,b,r,t=ref['/Rect']
        assert l>23 and b>45 and t<760 and l<r<589 and t>b
assert used==seen and len(used)==len(set(used))
target=Path('Decision-sheet.pdf')
if '--check' in sys.argv:
    assert target.read_bytes()==payload
else:
    part=target.with_suffix('.part')
    part.write_bytes(payload)
    part.replace(target)
print('Verified 4 printable pages,',len(used),'unique source links and',len(payload),'bytes.')
