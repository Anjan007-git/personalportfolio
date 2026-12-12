const fs = require('fs');

const cardCleanB64 = fs.readFileSync('scratch/card_clean_b64.txt', 'utf8').trim();
const oldCardHref = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAMAAADtGH4KAAAAY1BMVEUlHh3zn6r2SFXp2NfzZHKNX1MvKSr9PFa4dWfSgISmMD1DQEKvgYCDlpd6KzXglInZNUl8ODd9aGOoZFRcWFn/YGGMTEHgaVvZWVP/MVHR1dHBvLqieWukqabNdYP+b4fy5eQeBtd8AAAACXBIWXMAAAsSAAALEgHS3X78AAAAOklEQVQImQXBhwGAIBAAsaM+YEGwd/ef0oTjPj9jUCo+r0V6SDsD7kqCLiFrYd7GEC3r4mrX4sFPzQ9GLwJPWt7rpgAAAABJRU5ErkJggg==';

['cloned_site/about.html', 'cloned_site/about/index.html'].forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes(oldCardHref)) {
    content = content.replaceAll(oldCardHref, cardCleanB64);
    fs.writeFileSync(f, content, 'utf8');
    console.log('Replaced card href in', f);
  } else {
    console.log('oldCardHref not found in', f);
  }
});
