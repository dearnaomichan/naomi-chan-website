---
# Feel free to add content and custom Front Matter to this file.
# To modify the layout, see https://jekyllrb.com/docs/themes/#overriding-theme-defaults

layout: default
---

<!-- hero section -->
<div class="is-flex is-flex-direction-column justify-content-space-between">

  <!-- Big Name & Intro (Top Section grid) -->
  <div class="section py-6 px-5">

      <div class="columns is-multiline">
        <!-- Big Name / Logo mark (brutalist, massive screen-filling text) -->
        <div class="column is-12 mb-6">
        <h1 class="title is-size-1">Naomi Chan</h1>
        </div>

  <!-- Big Description & Metadata Column Grid -->
  <div class="column is-12">
  <div class="columns is-variable is-8">
  
  <!-- Big title -->
  <div class="column is-6">
    <p class="subtitle is-2">Digital Designer &amp; Creative Developer.</p>
  </div>


  <div class="column is-3 is-offset-1">
    <div class="content is-size-7">
      <p class="mb-1 is-size-6">Focus</p>
      <p class="mb-0">Creative Coding</p>
      <p class="mb-0">Web Development</p>
      <p class="mb-0">Graphic Design</p>
    </div>
  </div>

 
  <div class="column is-2">
    <div class="content is-size-7">
      <p class="mb-1 is-size-6">Location</p>
      <p>Seattle, WA <br> 47.6062° N, 122.3321° W</p>
    </div>
  </div>

  </div>
  </div>
  </div>
  </div>
 

<div class="container">
  <p class="subtitle is-1">Crafting experiences at the intersection of code and design.</p>
</div>



{% assign sorted_projects = site.projects | sort: "order" %}
{% for project in sorted_projects %}
  <a href="{{ project.url | relative_url }}">{{ project.title }}</a>
{% endfor %}

