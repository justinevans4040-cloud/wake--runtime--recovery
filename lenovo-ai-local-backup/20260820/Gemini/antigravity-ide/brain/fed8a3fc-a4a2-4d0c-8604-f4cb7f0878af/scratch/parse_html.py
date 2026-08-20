from bs4 import BeautifulSoup
import re

def extract(html_path):
    print(f'\n--- {html_path} ---')
    try:
        with open(html_path, 'r', encoding='utf-8') as f:
            html = f.read()
        soup = BeautifulSoup(html, 'html.parser')
        print('Buttons:')
        for btn in soup.find_all(role='button'):
            print(f'  text: {btn.get_text(strip=True)[:50]} | aria-label: {btn.get("aria-label", "")}')
        print('Elements with text:')
        for el in soup.find_all(string=re.compile('create|post|share|mind|select|computer|new', re.IGNORECASE)):
            parent = el.parent
            print(f'  tag: {parent.name} | text: {el.strip()[:50]}')
        print('Inputs:')
        for inp in soup.find_all('input'):
            print(f'  type: {inp.get("type")} | name: {inp.get("name")} | accept: {inp.get("accept")}')
    except Exception as e:
        print(e)

extract(r'C:\Users\justi\OneDrive\Documents\wakecodex\logs\local_publisher_debug\20260410-142418-559801-a-system-beats-emotion-every-tim-36c939\facebook-20260412-015303.html')
extract(r'C:\Users\justi\OneDrive\Documents\wakecodex\logs\local_publisher_debug\20260410-142418-559801-a-system-beats-emotion-every-tim-36c939\instagram-20260412-015258.html')
