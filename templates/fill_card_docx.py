"""Reference implementation: fill card-template.docx with a client's data. Pure text replacement in word/document.xml.
NEVER build the card docx from scratch: the page size (82x112 mm), text boxes and layout live in the template."""
import zipfile, json, sys, datetime
from xml.sax.saxutils import escape

def fill(template_path, out_path, d):
    """d keys: surname_ar, surname_fr, firstname_ar, firstname_fr, birth_date (date), birth_wilaya, profession,
    domicile, res_wilaya (e.g. 'ولاية الشلف'), nationality, room, id_type, id_number, issue_date (date),
    issued_wilaya, issued_commune, msila_date (date)"""
    def dmy(dt,sep): return dt.strftime('%d'+sep+'%m'+sep+'%Y')
    iso=lambda dt: dt.strftime('%Y-%m-%dT00:00:00Z')
    b=d['birth_date']
    v={
     'surname_ar':d['surname_ar'],'surname_fr':d['surname_fr'].upper(),
     'firstname_ar':d['firstname_ar'],'firstname_fr':d['firstname_fr'].upper(),
     # Word shows the birth date as YYYY-MM-DD on the card: RLM (U+200F) before each part, like the original file
     'birthdate_text':'‏%s‏-%s‏-%s'%(b.strftime('%d'),b.strftime('%m'),b.strftime('%Y')),
     'birthdate_iso':iso(b),
     'birth_wilaya':d['birth_wilaya'],'profession':d['profession'] or 'لاشيء','domicile':d['domicile'],
     'res_wilaya':d['res_wilaya'],'nationality':d['nationality'],'room':str(d['room']),
     'id_type':d['id_type'],'id_number':str(d['id_number']),
     'issue_date':dmy(d['issue_date'],'/'),'issue_date_iso':iso(d['issue_date']),
     'issued_wilaya':d['issued_wilaya'],'issued_commune':d['issued_commune'],
     'msila_date':dmy(d['msila_date'],'/'),'msila_date_iso':iso(d['msila_date']),
    }
    zin=zipfile.ZipFile(template_path)
    xml=zin.read('word/document.xml').decode('utf8')
    for k,val in v.items():
        xml=xml.replace('{{%s}}'%k, escape(val, {'"':'&quot;'}))
    assert '{{' not in xml, 'unfilled placeholder'
    zo=zipfile.ZipFile(out_path,'w',zipfile.ZIP_DEFLATED)
    for i in zin.infolist():
        zo.writestr(i, xml.encode('utf8') if i.filename=='word/document.xml' else zin.read(i.filename))
    zo.close()

SAMPLE=dict(surname_ar='خلافية',surname_fr='KHELAFI',firstname_ar='يوسف',firstname_fr='YOUSSOUF',
 birth_date=datetime.date(1983,10,12),birth_wilaya='الشلف',profession='لاشيء',domicile='بلدية أولاد فارس',
 res_wilaya='ولاية الشلف',nationality='جزائرية',room=105,id_type='بطاقة التعريف الوطنية',id_number=1568840,
 issue_date=datetime.date(2024,8,26),issued_wilaya='الشلف',issued_commune='أولاد فارس',msila_date=datetime.date(2026,10,3))
if __name__=='__main__':
    fill('card-template.docx','filled-sample.docx',SAMPLE)
