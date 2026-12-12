with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    c = f.read()

from bs4 import BeautifulSoup
soup = BeautifulSoup(c, 'html.parser')

exp_sec = soup.find('section', {'id': 'experience'})
if exp_sec:
    print(exp_sec.prettify())
