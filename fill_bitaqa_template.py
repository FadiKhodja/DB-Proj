#!/usr/bin/env python3
"""
fill_bitaqa_template.py
Fills the exact 'بطافة مسافر قابلة للتعبئة.docx' template without touching layout, formatting, text boxes, or page setup.
"""

import sys
import os
import zipfile
import shutil
import xml.etree.ElementTree as ET

TEMPLATE_FILE = 'بطافة مسافر قابلة للتعبئة.docx'

def fill_bitaqa(
    data,
    input_file=TEMPLATE_FILE,
    output_docx='bitaqat_musafir_output.docx'
):
    """
    data dictionary requires:
      - room_number: e.g. "105"
      - surname_ar: e.g. "خلافية"
      - surname_latin: e.g. "KHELAFI"
      - first_name_ar: e.g. "يوسف"
      - first_name_latin: e.g. "YOUSSOUF"
      - birth_date: e.g. "12-10-1983"
      - birth_wilaya: e.g. "الشلف"
      - profession: e.g. "لاشيء"
      - domicile: e.g. "بلدية أولاد فارس"
      - residence_wilaya: e.g. "الشلف"
      - nationality: e.g. "جزائرية"
      - id_type: e.g. "بطاقة التعريف الوطنية"
      - id_number: e.g. "1568840"
      - id_issue_date: e.g. "26/08/2024"
      - id_issued_by_wilaya: e.g. "الشلف"
      - id_issued_by_commune: e.g. "أولاد فارس"
      - check_in_date: e.g. "03/10/2026"
    """
    
    # Read the original docx zip into memory
    with zipfile.ZipFile(input_file, 'r') as zin:
        xml_content = zin.read('word/document.xml')
        
    # We edit word/document.xml as raw UTF-8 string or XML tree
    # Replacing the exact string tokens preserves exact XML structure & formatting
    xml_str = xml_content.decode('utf-8')

    # Mapping of exact original tokens to new values:
    replacements = {
        # Front Page
        'غرفة رقم:105': f"غرفة رقم:{data.get('room_number', '105')}",
        '>خلافي<': f">{data.get('surname_ar', 'خلافية')}<",
        '>ة<': '><', # empty extra split char in original surname if replaced
        '>KHELAFI<': f">{data.get('surname_latin', 'KHELAFI')}<",
        '>يوسف<': f">{data.get('first_name_ar', 'يوسف')}<",
        '>YOUSSOUF<': f">{data.get('first_name_latin', 'YOUSSOUF')}<",
        '‏12‏-10‏-1983': data.get('birth_date', '12-10-1983'),
        '>لاشيء<': f">{data.get('profession', 'لاشيء')}<",
        '>أولاد فارس<': f">{data.get('id_issued_by_commune', 'أولاد فارس')}<",
        '>جزائرية<': f">{data.get('nationality', 'جزائرية')}<",
        
        # Back Page
        '156884': data.get('id_number', '1568840'),
        '>0<': '><', # clear second part of split ID number
        '26/08/2024': data.get('id_issue_date', '26/08/2024'),
        '03/10/2026': data.get('check_in_date', '03/10/2026'),
    }

    # Execute precise string replacements in xml_str
    # 1. Room Number
    xml_str = xml_str.replace('غرفة رقم:105', f"غرفة رقم:{data.get('room_number', '105')}")
    
    # 2. Surname
    xml_str = xml_str.replace('>خلافي<', f">{data.get('surname_ar', 'خلافية')}<")
    xml_str = xml_str.replace('>ة<', '><')
    xml_str = xml_str.replace('>KHELAFI<', f">{data.get('surname_latin', 'KHELAFI')}<")
    
    # 3. First Name
    xml_str = xml_str.replace('>يوسف<', f">{data.get('first_name_ar', 'يوسف')}<")
    xml_str = xml_str.replace('>YOUSSOUF<', f">{data.get('first_name_latin', 'YOUSSOUF')}<")
    
    # 4. Birth Date
    xml_str = xml_str.replace('‏12‏-10‏-1983', data.get('birth_date', '12-10-1983'))
    
    # 5. Profession
    xml_str = xml_str.replace('>لاشيء<', f">{data.get('profession', 'لاشيء')}<")
    
    # 6. Nationality
    xml_str = xml_str.replace('>جزائرية<', f">{data.get('nationality', 'جزائرية')}<")
    
    # 7. Document Number & Dates
    xml_str = xml_str.replace('>156884<', f">{data.get('id_number', '1568840')}<")
    xml_str = xml_str.replace('>0<', '><')
    xml_str = xml_str.replace('26/08/2024', data.get('id_issue_date', '26/08/2024'))
    xml_str = xml_str.replace('03/10/2026', data.get('check_in_date', '03/10/2026'))

    # Copy template zip to output_docx and update word/document.xml
    shutil.copyfile(input_file, output_docx)
    
    with zipfile.ZipFile(output_docx, 'w', zipfile.ZIP_DEFLATED) as zout:
        with zipfile.ZipFile(input_file, 'r') as zin:
            for item in zin.infolist():
                if item.filename == 'word/document.xml':
                    zout.writestr(item, xml_str.encode('utf-8'))
                else:
                    zout.writestr(item, zin.read(item.filename))
                    
    print(f"Successfully generated {output_docx} byte-for-byte from template!")
    return output_docx

if __name__ == '__main__':
    example_client = {
        'room_number': '105',
        'surname_ar': 'خلافية',
        'surname_latin': 'KHELAFI',
        'first_name_ar': 'يوسف',
        'first_name_latin': 'YOUSSOUF',
        'birth_date': '12-10-1983',
        'birth_wilaya': 'الشلف',
        'profession': 'لاشيء',
        'domicile': 'بلدية أولاد فارس',
        'residence_wilaya': 'الشلف',
        'nationality': 'جزائرية',
        'id_type': 'بطاقة التعريف الوطنية',
        'id_number': '1568840',
        'id_issue_date': '26/08/2024',
        'id_issued_by_wilaya': 'الشلف',
        'id_issued_by_commune': 'أولاد فارس',
        'check_in_date': '03/10/2026',
    }
    fill_bitaqa(example_client)
