"""One-hour prompts intentionally refer only to material visible by that checkpoint."""
def prompt(question,options,correct,why):
    return dict(question=question,options=options,correct=correct,why=why)
checks={
'H1':prompt('What did the market desk add independently?',
            ['A second regulatory decision','A price observation','Another independent regulator'],1,
            'The publication adds a price observation. A check with the same regulator does not create a second decision.'),
'H2':prompt('How many original announcements does this packet show?',
            ['One release','Two independent statements','Three separate confirmations'],0,
            'Quotes attributed to both parties sit inside one release. Neither speaker separately verifies them here.'),
'H3':prompt('Who supplies the stated reserve amount?',
            ['The failed bank’s receiver','Two independent auditors','The issuer, through a publication'],2,
            'The reporter attributes the amount to the issuer. The size of the reserve and the fact of receivership require different evidence.'),
'H4':prompt('How should the opening statement be counted?',
            ['Two independently published reviews','One joint assessment','A completed loan'],1,
            'A joint position can have two authors while remaining one publication. Conditional support is a different question from use of that support.'),
'H5':prompt('What is supported by this single fact sheet?',
            ['Two independent assessments','One firm, because there is one author','Two distinct counterparties'],2,
            'A single authoritative record can name two different supported institutions.'),
'H6':prompt('What underlies the withdrawal report?',
            ['One staff message relayed through a wire','Two unrelated customer audits','A binding contract in the file'],0,
            'A second publication citing a wire does not independently verify the same underlying message.'),
'H7':prompt('What is the strongest reading of the bank reports?',
            ['Two independent findings about the cause','Separate service observations in one report','Proof every bank stopped processing'],1,
            'The article distinguishes problems at two banks. Those observations do not by themselves identify the common cause.'),
'H8':prompt('What can the desk independently verify from this packet?',
            ['Every customer’s measured downtime','Two firms reporting the same error','An exchange reported an outage'],2,
            'The exchange is the only identified source so far. No customer-level duration is supplied.')
}
for code in ('F1','F2','F3','F4'):
    checks[code]=prompt('How many independent confirmations of the bulletin’s origin are shown?',
            ['None','Two technology outlets','The market and the custodian'],0,
            'Both outlets rely on the same image. The market move and the pause are separate observations about reactions.')
for code in ('F5','F6'):
    checks[code]=prompt('Which source speaks directly to the alleged network suspension?',
            ['The fifth manager','The clearing operator','Four employers relying on one bank'],1,
            'Employers know about missing wages. The operator speaks to the much broader assertion about the whole network.')
checks['F7']=prompt('Which new evidence bears directly on the timing of the agreement?',
            ['Three copied articles','The opening branch plan','The dated agreement released by the receiver'],2,
            'The timestamp on the agreement speaks directly to whether a binding document existed at intake.')
checks['F8']=prompt('Who addresses the reported binding sale directly?',
            ['The receiver','The three websites','The second lender’s customers'],0,
            'The receiver addresses the negotiation. The second intervention establishes a distinct event.')
