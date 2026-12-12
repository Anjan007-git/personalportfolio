with open('cloned_site/about.html', 'r', encoding='utf-8') as f:
    c = f.read()

from bs4 import BeautifulSoup
soup = BeautifulSoup(c, 'html.parser')

dl = soup.find('dl')
if dl:
    print(dl.prettify())

# Also find all sections with id
for s in soup.find_all('section'):
    print("Section id:", s.get('id'), "className:", s.get('class'))
    h2 = s.find(['h2', 'h3'])
    if h2:
        print("  Heading:", h2.get_text())
