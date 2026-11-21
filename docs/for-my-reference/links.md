---
title: "links"
stage: "evergreen"
tags: [reference]
planted: "2026-11-16"
tended: "2026-11-16"
links_to: []
unlisted: true
archived: false
random: false
aliases: []
draft: false
---
the syntax first, then how it looks on the site. the sample sentence throughout is: diction is done with the tip of the tongue on the teeth.

## links

square brackets are written with codes in the box below so the garden doesn't turn the examples into real links.

<pre><code>[a link](https://en.wikipedia.org/wiki/Diction)
&lt;https://en.wikipedia.org/wiki/Diction&gt;
[a link with a hover title](https://en.wikipedia.org/wiki/Diction "diction")
[opens in a new tab](https://en.wikipedia.org/wiki/Diction){ target="_blank" }
[another note in the garden](for_my_reference.md)
[a heading in another note](text.md#headings)
[jump to a heading on this page](#links)
&nbsp;
wikilinks, like in obsidian:
[[for_my_reference]]
[[for_my_reference|a custom label]]
[[text#headings]]
[[text#headings|a custom label]]
[[text#escaping]]</code></pre>

- [diction is done with the tip of the tongue on the teeth](https://en.wikipedia.org/wiki/Diction)
- <https://en.wikipedia.org/wiki/Dental_consonant>
- [diction is done with the tip of the tongue on the teeth](https://en.wikipedia.org/wiki/Diction "a hover title")
- [diction is done with the tip of the tongue on the teeth](https://en.wikipedia.org/wiki/Diction){ target="_blank" }
- [diction is done with the tip of the tongue on the teeth](for_my_reference.md)
- [diction is done with the tip of the tongue on the teeth](text.md#headings)
- [diction is done with the tip of the tongue on the teeth](#links)
- [[for_my_reference]]
- [[for_my_reference|diction is done with the tip of the tongue on the teeth]]
- [[text#headings]]
- [[text#headings|diction is done with the tip of the tongue on the teeth]]

external links are rendered as plain links. to put a glyph beside one, use an inline image from the [[icons]] gallery:

```html
<a href="https://www.youtube.com/watch?v=diction"><img class="icon" src="/assets/icons/media/music.svg" alt="">a video about diction</a>
```

diction is done with the <img class="icon" src="/assets/icons/nature/leaf.svg" alt=""> tip of the tongue on the <img class="icon" src="/assets/icons/nature/mountain.svg" alt=""> teeth.

## outgoing links and backlinks

links between notes are tracked automatically, and this note's own links are not shown to itself. the page labels them **outgoing links** and **backlinks**.

- a note that links to another note shows its destinations under **outgoing links** near the top of the page
- the note being linked to lists the notes that link to it under **backlinks** at the bottom, numbered like footnotes
- this works for wikilinks, normal `.md` links and embeds
- to add a link without writing one in the text, list it in the front matter with `links_to`, shown in the page metadata section below
