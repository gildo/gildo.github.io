---
layout: default
---
{% assign mesi = "gennaio,febbraio,marzo,aprile,maggio,giugno,luglio,agosto,settembre,ottobre,novembre,dicembre" | split: "," %}
<main class="casa" markdown="1">

# Gildo Fiorito

## Articoli

{% for p in site.posts %}{% assign m = p.date | date: "%-m" | minus: 1 %}- [{{ p.title }}]({{ p.url | relative_url }}) <time datetime="{{ p.date | date: '%Y-%m-%d' }}">{{ p.date | date: "%-d" }} {{ mesi[m] }} {{ p.date | date: "%Y" }}</time>
{% endfor %}

## Giochi

- [Potty & Marta](/games/potty-marta/)
- [Snake](/games/snake/)
- [Yellow Danger](/games/yellow_danger/)
- [Pong](/games/pong/)

## Altrove

- [GitHub](https://github.com/gildo)
- [Twitter](https://twitter.com/_gildo)

</main>
