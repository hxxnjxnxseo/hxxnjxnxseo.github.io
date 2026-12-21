---
layout: board-page
title: 'Curriculum Vitae'
permalink: /cv/
description: 'Curriculum vitae of Hyunjune Seo.'
---
{%- assign cv = site.data.profile.cv | relative_url -%}
<div class="cv-bar">
  <a class="btn" href="{{ cv }}" download>download pdf</a>
  <a class="btn" href="{{ cv }}" target="_blank" rel="noopener">open in new tab</a>
</div>
<div class="cv-frame">
  <iframe src="{{ cv }}" title="Curriculum vitae of {{ site.data.profile.name }} (PDF)"></iframe>
</div>
