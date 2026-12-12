for path in ['cloned_site/work.html', 'cloned_site/work/index.html']:
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    c = c.replace('self.__next_f.push([1,"20:[', 'self.__next_f.push([1,"\\n20:[')
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(c)
    print('Fixed newline in', path)
