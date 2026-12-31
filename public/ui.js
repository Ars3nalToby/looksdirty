// Small page helpers: "there is more below" cue, header shadow, Esc key, touch-only settings.
const $ = (id) => document.getElementById(id);

for (const box of document.querySelectorAll('.page, .sheet')) {
  const cue = document.createElement('div');
  cue.className = 'more';
  cue.innerHTML =
    '<button type="button" tabindex="-1" aria-hidden="true"><svg class="i"><path d="M5 9l7 7 7-7"/></svg></button>';
  box.append(cue);
  const update = () => {
    if (box.hidden) return;
    const left = box.scrollHeight - box.clientHeight - box.scrollTop;
    cue.classList.toggle('on', left > 24);
    box.classList.toggle('moved', box.scrollTop > 6);
  };
  cue.firstChild.onclick = () =>
    box.scrollBy({
      top: box.clientHeight * 0.75,
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    });
  box.addEventListener('scroll', update, { passive: true });
  box.addEventListener('toggle', update, true);
  new MutationObserver(() => requestAnimationFrame(update)).observe(box, {
    attributes: true,
    attributeFilter: ['hidden'],
  });
  const sizes = new ResizeObserver(update);
  sizes.observe(box);
  for (const child of box.children) if (child !== cue) sizes.observe(child);
}

// Esc closes whatever is on top. During a job it pauses.
// The video panel is left out on purpose: closing it throws the video away.
const closers = [
  ['snap', '#bSnapX'],
  ['settings', '#bClose'],
  ['write', '#bWriteX'],
  ['pause', '#bResume'],
  ['cmp', '#bCard'],
  ['jobs', '#jobs .back'],
  ['shop', '#shop .back'],
  ['awards', '#awards .back'],
];
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || e.repeat || !$('clip').hidden || document.body.hasAttribute('data-wait')) return;
  const open = closers.find(([id]) => !$(id).hidden);
  if (open) document.querySelector(open[1]).click();
  else if (!$('hud').hidden) $('bMenu').click();
});

// The "above your finger" slider does nothing for a mouse, so only show it on touch screens.
if (!matchMedia('(any-pointer:coarse)').matches) $('lift').closest('.lf').hidden = true;
