---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
description: "All pages on this site."
---

{% include base_path %}

There is also an [XML version]({{ base_path }}/sitemap.xml) for search engines.

## Pages

{% assign pages = site.pages | where_exp: "item", "item.title" | sort: "title" %}
<ul>
{% for item in pages %}{% unless item.sitemap == false or item.url == page.url %}<li><a href="{{ base_path }}{{ item.url }}">{% if item.url == "/" %}Home{% else %}{{ item.title | smartify }}{% endif %}</a></li>
{% endunless %}{% endfor %}
</ul>

## Projects

<ul>
{% assign items = site.project | sort: "date" | reverse %}{% for item in items %}<li><a href="{{ base_path }}{{ item.url }}">{{ item.title | smartify }}</a></li>
{% endfor %}
</ul>

## Talks

<ul>
{% for item in site.talks reversed %}<li><a href="{{ base_path }}{{ item.url }}">{{ item.title | smartify }}</a></li>
{% endfor %}
</ul>

## Teaching

<ul>
{% assign items = site.teaching | sort: "date" | reverse %}{% for item in items %}<li><a href="{{ base_path }}{{ item.url }}">{{ item.title | smartify }}</a>, {{ item.term }}</li>
{% endfor %}
</ul>
