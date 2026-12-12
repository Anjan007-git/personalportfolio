const fs = require('fs');

const cardCleanB64 = fs.readFileSync('scratch/card_clean_b64.txt', 'utf8').trim();

const oldCardBlur = 'blurDataURL:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAYAAAAICAMAAADtGH4KAAAAY1BMVEUlHh3zn6r2SFXp2NfzZHKNX1MvKSr9PFa4dWfSgISmMD1DQEKvgYCDlpd6KzXglInZNUl8ODd9aGOoZFRcWFn/YGGMTEHgaVvZWVP/MVHR1dHBvLqieWukqabNdYP+b4fy5eQeBtd8AAAACXBIWXMAAAsSAAALEgHS3X78AAAAOklEQVQImQXBhwGAIBAAsaM+YEGwd/ef0oTjPj9jUCo+r0V6SDsD7kqCLiFrYd7GEC3r4mrX4sFPzQ9GLwJPWt7rpgAAAABJRU5ErkJggg=="';
const newCardBlur = `blurDataURL:"${cardCleanB64}"`;

const files = [
  'cloned_site/_next/static/chunks/app/(site)/about/page-5c3eb29d251a205e.js',
  'cloned_site/_next/static/chunks/app/(site)/layout-114056d30e0e7332.js'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes(oldCardBlur)) {
    content = content.replace(oldCardBlur, newCardBlur);
    fs.writeFileSync(f, content, 'utf8');
    console.log('Replaced card blur in', f);
  } else {
    console.log('oldCardBlur not found in', f);
  }
});
