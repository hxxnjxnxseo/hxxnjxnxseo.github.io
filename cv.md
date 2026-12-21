---
layout: board-page
title: 'Curriculum Vitae'
permalink: /cv/
description: 'Curriculum vitae of Hyunjune Seo.'
download: /files/CV.pdf
---
{%- assign cv = site.data.profile.cv | relative_url -%}
<div class="cv-frame">
  <iframe src="{{ cv }}" title="Curriculum vitae of {{ site.data.profile.name }} (PDF)"></iframe>
</div>
